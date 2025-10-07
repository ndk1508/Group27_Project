const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());

// ✅ Route kiểm tra
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Server is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

const userRoutes = require('./routes/user');
app.use('/users', userRoutes);

