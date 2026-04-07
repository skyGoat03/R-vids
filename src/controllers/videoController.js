const Video = require('../models/video');
const WatchEvent = require('../models/watchEvent');
const redisClient = require("../config/redis.js");
const mongoose = require('mongoose');

exports.getVideos = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const videos = await Video.find()
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip);

        const total = await Video.countDocuments();

        res.json({ page, limit, total, videos });
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
};

exports.getVideoByID = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({ message: "Invalid Video ID" });

        const foundVideo = await Video.findById(id);

        if (!foundVideo)
            return res.status(404).json({ message: "Video not found" });

        res.status(200).json(foundVideo);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

exports.recordWatch = async (req, res) => {
    try {
        const { userId, videoId } = req.body;

        if (!userId || !videoId)
            return res.status(400).json({ message: "userId and videoId required" });

        if (!mongoose.Types.ObjectId.isValid(videoId))
            return res.status(400).json({ message: "Invalid videoId" });

        const videoExists = await redisClient.get(`video:${videoId}:exists`);

        console.log('videoId received:', videoId);         // ← add this
        console.log('type:', typeof videoId);              // ← add this
        console.log('isValid:', mongoose.Types.ObjectId.isValid(videoId));
        if (!videoExists) {
            const foundVideo = await Video.findById(videoId).lean();
            if (!foundVideo)
                return res.status(404).json({ message: "Video not found" });
            await redisClient.set(`video:${videoId}:exists`, '1', { EX: 3600 });
        }

        await redisClient.lPush('watch_events', JSON.stringify({ userId, videoId, watchedAt: Date.now() })); // ← plural
        await redisClient.incr(`video:${videoId}:views`);
        await redisClient.sAdd('dirty_videos', videoId); // ← plural

        res.status(201).json({ message: "Watch event recorded" });
    } catch (error) {
        console.error('recordWatch error:', error);
        res.status(500).json({ message: "Server error" });
    }
};

exports.getTrending = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const cacheKey = `trending:${limit}`;
        const cached = await redisClient.get(cacheKey);

        if (cached) return res.json(JSON.parse(cached));

        const videos = await Video.find()
            .sort({ views: -1 })
            .limit(limit)
            .lean();

        const response = { count: videos.length, videos };
        await redisClient.setEx(cacheKey, 60, JSON.stringify(response));
        res.json(response);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
