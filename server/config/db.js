// MongoDB connection configuration

const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost:27017/smart-billing-system';

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.log('MongoDB connection error:', err));

module.exports = mongoose;