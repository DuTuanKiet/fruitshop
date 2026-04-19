const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  street: String,
  ward: String,
  district: String,
  city: String,
  isDefault: { type: Boolean, default: false }
}, { _id: false });

const userSchema = new mongoose.Schema(
  {
    // Basic info
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      select: false
    },

    avatar: {
      type: String,
      default: null
    },

    phone: {
      type: String,
      default: null
    },

    provider: {
      type: String,
      enum: ['local', 'google'],
      default: 'local'
    },

    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
      index: true
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true
    },

    // 📦 Ecommerce fields
    membership: {
      type: String,
      enum: ['Standard', 'Silver', 'Gold', 'Platinum'],
      default: 'Standard',
      index: true
    },

    addresses: [addressSchema],

    totalOrders: {
      type: Number,
      default: 0
    },

    totalSpent: {
      type: Number,
      default: 0
    },

    lastOrderAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

// Hash password
userSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare password
userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
