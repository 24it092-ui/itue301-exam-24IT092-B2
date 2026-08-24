const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 3 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, 
  phone: { type: String, required: true, minlength: 10 },
  membershipType: { 
    type: String, 
    enum: ['basic', 'premium', 'platinum'], 
    default: 'basic' 
  },
  role: { type: String, enum: ['Member', 'Admin', 'Trainer'], default: 'Member' }
});

module.exports = mongoose.model('Member', memberSchema);
