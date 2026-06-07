# 🏥 Clinic Landing Page - د. أحمد سالم

A professional bilingual (Arabic/English) landing page for a general physician clinic.

## Features
- ✅ Bilingual (Arabic ↔ English) with RTL/LTR support
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Appointment booking system with backend API
- ✅ Smooth scroll animations
- ✅ WhatsApp & phone contact integration
- ✅ Node.js + Express backend

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Storage**: In-memory (easily replaceable with MongoDB/MySQL)

## Project Structure
```
clinic-landing/
├── server.js          # Express server + API
├── package.json
└── public/
    ├── index.html     # Main landing page
    ├── css/
    │   └── style.css  # Styles
    └── js/
        └── app.js     # Frontend logic
```

## Setup & Run
```bash
npm install
npm start
# Open http://localhost:3000
```

## API Endpoints
- `POST /api/appointment` - Book an appointment
- `GET /api/appointments` - Get all appointments (admin)

## Sections
1. **Hero** - Doctor intro + CTA
2. **Services** - 6 medical services
3. **About** - Doctor bio & qualifications
4. **Booking** - Appointment form with validation
5. **Contact** - Phone, WhatsApp, Email
