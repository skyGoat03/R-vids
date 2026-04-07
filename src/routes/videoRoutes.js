const express = require('express');
const router = express.Router();
const videoController = require("../controllers/videoController.js");


router.get("/videos", videoController.getVideos);
router.get("/videos/:id", videoController.getVideoByID);
router.post("/watch", videoController.recordWatch);
router.get("/videos/trending", videoController.getTrending);

module.exports = router;

