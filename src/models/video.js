const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,

    },
    category: {
        type: String,
        required: true
    },
    views: {
        type: Number,
        default: 0,
    },
    duration: {
        type: Number
    },
    uploadDate: {
        type: Date,
        default: Date.now
    },
},
    {
        timestamps: true
    }

);

videoSchema.index({ view: -1 });

module.exports = mongoose.model('Video', videoSchema);

