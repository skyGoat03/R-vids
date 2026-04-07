const express = require('express')
const mongoose = require('mongoose');
require('./jobs/viewFlushJob')

const videoRoutes = require('./routes/videoRoutes');

const app = express();
app.use(express.json());

app.use('/api', videoRoutes);

const MONGO_URI = 'mongodb+srv://roshan:hXQyIDOC6GxR1Vcv@cluster0.9qvgcxi.mongodb.net/?appName=Cluster0'

mongoose.connect(MONGO_URI).then(() => console.log('MongoDB connected'))
    .catch((err) => console.error("Mongo connection failed:", err))

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app