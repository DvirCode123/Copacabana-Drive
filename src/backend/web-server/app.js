const express = require('express');
var app = express(); 

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, user-id');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const filesRoutes = require('./routes/filesRoutes.js');
const userRoutes = require('./routes/usersRoutes.js');

app.use('/api', filesRoutes); 
app.use('/api', userRoutes);

app.listen(8080, () => console.log("Server running on 8080"));