const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const pool = require('./db');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function requireFields(body, fields) {
  const missing = fields.filter((field) => !body[field] || String(body[field]).trim() === '');
  if (missing.length) {
    const error = new Error(`Missing required fields: ${missing.join(', ')}`);
    error.status = 400;
    throw error;
  }
}

app.post('/api/employer-leads', async (req, res, next) => {
  try {
    requireFields(req.body, ['companyName', 'contactName', 'phone', 'location']);
    const workersRequired = req.body.workersRequired ? Number(req.body.workersRequired) : null;
    await pool.execute(
      `INSERT INTO employer_leads
      (company_name, contact_name, phone, email, industry, workers_required, location, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.body.companyName.trim(),
        req.body.contactName.trim(),
        req.body.phone.trim(),
        req.body.email || null,
        req.body.industry || null,
        Number.isFinite(workersRequired) ? workersRequired : null,
        req.body.location.trim(),
        req.body.message || null
      ]
    );
    res.status(201).json({ success: true, message: 'Deployment request submitted successfully.' });
  } catch (error) { next(error); }
});

app.post('/api/worker-applications', async (req, res, next) => {
  try {
    requireFields(req.body, ['fullName', 'phone', 'city', 'category']);
    await pool.execute(
      `INSERT INTO worker_applications (full_name, phone, city, category, experience)
       VALUES (?, ?, ?, ?, ?)`,
      [req.body.fullName.trim(), req.body.phone.trim(), req.body.city.trim(), req.body.category.trim(), req.body.experience || null]
    );
    res.status(201).json({ success: true, message: 'Worker application submitted successfully.' });
  } catch (error) { next(error); }
});

app.post('/api/contact-messages', async (req, res, next) => {
  try {
    requireFields(req.body, ['contactName', 'email', 'message']);
    await pool.execute(
      `INSERT INTO contact_messages
      (company_name, contact_name, email, phone, industry, headcount, message)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.body.companyName || null, req.body.contactName.trim(), req.body.email.trim(), req.body.phone || null, req.body.industry || null, req.body.headcount || null, req.body.message.trim()]
    );
    res.status(201).json({ success: true, message: 'Message sent successfully.' });
  } catch (error) { next(error); }
});

app.get('/api/dashboard', async (req, res, next) => {
  try {
    if (req.query.key !== process.env.ADMIN_KEY) {
      return res.status(401).json({ success: false, message: 'Invalid admin key.' });
    }
    const [employers] = await pool.query('SELECT * FROM employer_leads ORDER BY created_at DESC LIMIT 100');
    const [workers] = await pool.query('SELECT * FROM worker_applications ORDER BY created_at DESC LIMIT 100');
    const [contacts] = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 100');
    res.json({ success: true, employers, workers, contacts });
  } catch (error) { next(error); }
});

app.get(['/','/home'], (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ success: false, message: 'API route not found.' });
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ success: false, message: error.message || 'Server error' });
});

app.listen(PORT, () => console.log(`WorkforcePro running at http://localhost:${PORT}`));
