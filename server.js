const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory appointments storage (replace with DB in production)
const appointments = [];

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Book appointment API
app.post('/api/appointment', (req, res) => {
  const { name, phone, email, date, time, message } = req.body;

  if (!name || !phone || !date || !time) {
    return res.status(400).json({
      success: false,
      message: 'الرجاء ملء جميع الحقول المطلوبة'
    });
  }

  const appointment = {
    id: Date.now(),
    name,
    phone,
    email: email || '',
    date,
    time,
    message: message || '',
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);

  console.log('New appointment:', appointment);

  res.json({
    success: true,
    message: 'تم حجز موعدك بنجاح! سنتواصل معك قريباً للتأكيد.',
    appointment
  });
});

// Get all appointments (admin)
app.get('/api/appointments', (req, res) => {
  res.json({ success: true, appointments });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
