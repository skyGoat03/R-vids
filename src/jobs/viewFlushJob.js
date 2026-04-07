const cron = require("node-cron")
const flushViews = require("../workers/flushViews");

cron.schedule("*/30* * * * *", async () => {
    await flushViews();
});