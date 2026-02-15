import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  // Site Settings
  siteName: {
    type: String,
    default: 'Arihant Heritage'
  },
  siteTagline: {
    type: String,
    default: 'Crafting Divine Spaces'
  },
  siteEmail: {
    type: String,
    default: 'info@arihant.com'
  },
  sitePhone: {
    type: String,
    default: '+91 93193 74633'
  },
  siteAddress: {
    type: String,
    default: 'Mall 21, Mirza Ismail Rd, Jaipur, Rajasthan'
  },

  // Email Settings
  emailHost: {
    type: String,
    default: 'smtp.gmail.com'
  },
  emailPort: {
    type: Number,
    default: 587
  },
  emailUser: {
    type: String,
    default: ''
  },
  emailPassword: {
    type: String,
    default: ''
  },
  emailFrom: {
    type: String,
    default: 'noreply@arihant.com'
  },
  emailTo: {
    type: String,
    default: 'admin@arihant.com'
  },

  // Social Media
  facebookUrl: {
    type: String,
    default: ''
  },
  instagramUrl: {
    type: String,
    default: ''
  },
  twitterUrl: {
    type: String,
    default: ''
  },
  linkedinUrl: {
    type: String,
    default: ''
  },
  youtubeUrl: {
    type: String,
    default: ''
  },

  // Business Settings
  currency: {
    type: String,
    default: 'INR'
  },
  currencySymbol: {
    type: String,
    default: '₹'
  },
  taxRate: {
    type: Number,
    default: 18
  },
  businessHours: {
    type: String,
    default: 'Mon-Sat: 9:00 AM - 6:00 PM'
  },

  // Contact Form Settings
  contactFormEnabled: {
    type: Boolean,
    default: true
  },
  contactEmailNotification: {
    type: Boolean,
    default: true
  },
  
  // Maintenance Mode
  maintenanceMode: {
    type: Boolean,
    default: false
  },
  maintenanceMessage: {
    type: String,
    default: 'We are currently under maintenance. Please check back soon.'
  }
}, {
  timestamps: true
});

// Singleton pattern - only one settings document
settingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;