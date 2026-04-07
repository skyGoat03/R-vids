const { createClient } = require("redis");

const client = createClient({
    username: 'default',
    password: 'HJZJaGlEK7KFmbir93K2Q5wMpLisO5tD',
    socket: {
        host: 'redis-10532.crce276.ap-south-1-3.ec2.cloud.redislabs.com',
        port: 10532
    }
});

client.on('error', err => console.log('Redis Client Error', err));

(async () => {
    await client.connect();
})();

module.exports = client;
