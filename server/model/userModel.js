const { Schema, model } = require('mongoose');

const todoSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  }
});

const userSchema = new Schema({
  name: String,
  email: String,
  password: String,
  isActive: {
    type: Boolean,
    default: true
  },
  todos: {
    type: [todoSchema],
    default: []
  }

}, {
  timestamps: true
});

module.exports = model('users', userSchema);