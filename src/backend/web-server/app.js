const express = require('express');
const cors = require('cors');
var app = express();
const mongoose = require('mongoose');

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'user-id']
}));

const mongoURI = process.env.MONGO_URI
mongoose.connect(mongoURI)
    .then(() => console.log("Successfully connected to MongoDB"))
    .catch(err => console.error("MongoDB Connection Error:", err));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const filesRoutes = require('./routes/filesRoutes.js');
const userRoutes = require('./routes/usersRoutes.js');

app.use('/api', filesRoutes); 
app.use('/api', userRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));