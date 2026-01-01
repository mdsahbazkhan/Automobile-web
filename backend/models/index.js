const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  priceRange: { type: String, required: true },
  duration: { type: String, required: true }
}, { timestamps: true });

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  experience: { type: String, required: true },
  specialization: { type: String, required: true },
  image: { type: String }
}, { timestamps: true });

const GallerySchema = new mongoose.Schema({
  url: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true }
}, { timestamps: true });

const FAQSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true }
}, { timestamps: true });

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String }
}, { timestamps: true });

const ContactSchema = new mongoose.Schema({
  phone: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  hours: { type: String, required: true }
}, { timestamps: true });

const VideoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true }
}, { timestamps: true });

module.exports = {
  Service: mongoose.model('Service', ServiceSchema),
  Team: mongoose.model('Team', TeamSchema),
  Gallery: mongoose.model('Gallery', GallerySchema),
  FAQ: mongoose.model('FAQ', FAQSchema),
  Brand: mongoose.model('Brand', BrandSchema),
  Contact: mongoose.model('Contact', ContactSchema),
  Video: mongoose.model('Video', VideoSchema)
};