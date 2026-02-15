import express from 'express';
import nodemailer from 'nodemailer';
import Contact from '../models/Contact.js';

const router = express.Router();

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Home page
router.get('/', (req, res) => {
  res.render('front/index');
});

// Contact page
router.get('/contact-us', (req, res) => {
  res.render('front/contact-us', { success: null, error: null });
});

// Contact form submission
router.post('/contact-us', async (req, res) => {
  try {
    const { name, email, phone, subject, message, role } = req.body;

    if (!name || !email || !subject || !message) {
      return res.render('front/contact-us', {
        success: null,
        error: 'Please fill in all required fields'
      });
    }

    const contact = new Contact({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : null,
      subject: subject.trim(),
      message: message.trim(),
      role: role || null,
      status: 'new'
    });

    await contact.save();

    console.log('✅ Contact form saved:', contact._id);

    if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_FROM,
          to: process.env.EMAIL_TO,
          subject: `New Contact Form: ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Role:</strong> ${role || 'N/A'}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
            <hr>
            <p><small>Received at: ${new Date().toLocaleString()}</small></p>
          `
        });
        console.log('✅ Email notification sent');
      } catch (emailError) {
        console.error('❌ Email sending error:', emailError.message);
      }
    }

    res.render('front/contact-us', {
      success: 'Thank you! Your message has been sent successfully. We will get back to you soon.',
      error: null
    });

  } catch (error) {
    console.error('❌ Contact form error:', error);
    res.render('front/contact-us', {
      success: null,
      error: 'An error occurred. Please try again.'
    });
  }
});

// Other frontend pages
const frontPages = [
  'about-us', 'our-team', 'our-creation', 'our-clients',
  'devotee-stories', 'domestic-projects', 'international-projects',
  'large-temples', 'product-detail-page', 'blog', 'careers',
  'global-shipping', 'customize-design', 'our-process'
];

frontPages.forEach(page => {
  router.get(`/${page}`, (req, res) => {
    res.render(`front/${page}`);
  });
});

export default router;
