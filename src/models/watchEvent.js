const mongoose = require('mongoose');

const watchEvent = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users"
    },

    videoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video"
    },
    watchedAt: {
        type: Date,
        default: Date.now
    }

});


watchEvent.index({ videoId: 1 });
watchEvent.index({ userId: 1 });


module.exports = mongoose.model("watchEvent", watchEvent);

