require('dotenv').config();
const express = require('express');
const connectDB = require('./Config/databaseConfig');

// Connect to the database
connectDB();
const app = express();
const productRoutes = require('./Routes/ProductsRoute');
const userRoutes = require('./Routes/UserRoute');

// Middleware to parse JSON requests
app.use(express.json());

app.use('/products', productRoutes);
app.use('/users', userRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);

});

