import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from './db.js';

const app = express();
const PORT = 3001;

// Secret key for JWT (in production, use environment variables)
const JWT_SECRET = 'cravebite_super_secret_key_2026';

app.use(cors());
app.use(express.json());

// --- AUTH API ---

app.post('/api/auth/register', async (req, res) => {
  const { fullName, email, password, role } = req.body;
  
  if (!fullName || !email || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Check if user already exists
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (row) return res.status(400).json({ error: 'User already exists with this email' });

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Insert new user
      const sql = 'INSERT INTO users (fullName, email, password, role) VALUES (?, ?, ?, ?)';
      db.run(sql, [fullName, email, hashedPassword, role], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        
        // Generate JWT
        const token = jwt.sign({ id: this.lastID, role }, JWT_SECRET, { expiresIn: '24h' });
        
        res.status(201).json({
          message: 'User registered successfully',
          token,
          user: { id: this.lastID, fullName, email, role }
        });
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(400).json({ error: 'Invalid email or password' });

    try {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ error: 'Invalid email or password' });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });

      res.json({
        message: 'Logged in successfully',
        token,
        user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  });
});

// Middleware to authenticate JWT
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
  }
};

// --- MENU API ---

app.get('/api/menu/:restaurantId', (req, res) => {
  const { restaurantId } = req.params;
  db.all('SELECT * FROM menu_items WHERE restaurant_id = ?', [restaurantId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/menu/:restaurantId', authMiddleware, (req, res) => {
  const { restaurantId } = req.params;
  const { name, description, price, image, category } = req.body;
  
  const sql = 'INSERT INTO menu_items (restaurant_id, name, description, price, image, category) VALUES (?, ?, ?, ?, ?, ?)';
  db.run(sql, [restaurantId, name, description, price, image, category], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, restaurant_id: restaurantId, name, description, price, image, category });
  });
});

app.put('/api/menu/:restaurantId/:itemId', authMiddleware, (req, res) => {
  const { itemId, restaurantId } = req.params;
  const { name, description, price, image, category } = req.body;
  
  const sql = 'UPDATE menu_items SET name = ?, description = ?, price = ?, image = ?, category = ? WHERE id = ? AND restaurant_id = ?';
  db.run(sql, [name, description, price, image, category, itemId, restaurantId], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

app.delete('/api/menu/:restaurantId/:itemId', authMiddleware, (req, res) => {
  const { itemId, restaurantId } = req.params;
  
  const sql = 'DELETE FROM menu_items WHERE id = ? AND restaurant_id = ?';
  db.run(sql, [itemId, restaurantId], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// --- ORDERS API ---

app.post('/api/orders', authMiddleware, (req, res) => {
  const { restaurant_id, customer_email, items, total_amount } = req.body;
  const itemsJson = JSON.stringify(items);
  
  const sql = 'INSERT INTO orders (restaurant_id, customer_email, items, total_amount, status) VALUES (?, ?, ?, ?, ?)';
  db.run(sql, [restaurant_id, customer_email, itemsJson, total_amount, 'Placed'], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, status: 'Placed' });
  });
});

app.get('/api/restaurant/orders/:restaurantId', authMiddleware, (req, res) => {
  const { restaurantId } = req.params;
  db.all('SELECT * FROM orders WHERE restaurant_id = ? ORDER BY created_at DESC', [restaurantId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const orders = rows.map(row => ({
      ...row,
      items: JSON.parse(row.items)
    }));
    res.json(orders);
  });
});

app.get('/api/orders/:orderId', authMiddleware, (req, res) => {
  const { orderId } = req.params;
  db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Order not found' });
    
    row.items = JSON.parse(row.items);
    res.json(row);
  });
});

app.patch('/api/orders/:orderId/status', authMiddleware, (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  
  const sql = 'UPDATE orders SET status = ? WHERE id = ?';
  db.run(sql, [status, orderId], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes, status });
  });
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
