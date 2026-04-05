const express = require('express');
const mongoose = require('mongoose');

const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/auth', require('./routes/authRoute'));
app.use('/api/foods', require('./routes/foodRoutes'));
app.use('/api/cart', require('./routes/cartRoute'));
app.use('/api/orders', require('./routes/orderRoute'));
app.use('/api/payment', require('./routes/paymentRoute'));

mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch(error=>{
    console.error('Error connecting to MongoDB', error);
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})