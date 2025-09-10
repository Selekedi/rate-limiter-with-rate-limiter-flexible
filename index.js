const express = require("express")
const { RateLimiterRedis } = require("rate-limiter-flexible")
const Redis = require("ioredis")

const app = express()
const redisClient = new Redis()

const redisLimiter = new RateLimiterRedis({
    storeClient:redisClient,
    points:100,
    duration:60
})

app.use(async (req, res, next) => {
    try {
        await redisLimiter.consume(req.ip)
        next()
    } catch (error) {
        res.status(429).send("Too many requests, slow down")
    }
})

app.get("/api/test", (req,res) => {
    res.send("This route is rate-limited")
})

app.listen(3000, () => {
    console.log("listening on port 3000")
})