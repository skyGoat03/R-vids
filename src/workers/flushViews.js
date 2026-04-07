const redisClient = require("../config/redis.js")

const video = require('../models/video.js');
const watchEvent = require("../models/watchEvent.js");

async function flushViews() {

    const watchedVideos = await redisClient.sMembers('dirty_videos')
    for (const watchedVideo of watchedVideos) {
        const views = await redisClient.getDel(`video:${watchedVideo}:views`);
        await video.updateOne({ _id: watchedVideo }, { $inc: { views: parseInt(views, 10) } });
        await redisClient.sRem('dirty_videos', watchedVideo);
    }
    const event = await redisClient.lRange('watch_events', 0, -1);
    if (event.length) {
        const parsed = event.map(e => JSON.parse(e));
        await watchEvent.insertMany(parsed);
        await redisClient.del('watch_events');
    }

    await redisClient.del('trending:10');
    console.log(`Flushed ${videoIds.length} videos, ${events.length} watch events`);
}

module.exports = flushViews