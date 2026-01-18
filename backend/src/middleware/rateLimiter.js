import rateLimiter from '../config/upstash.js';

const RateLimiter = async (req, res, next) => {
    try{
        const { success } = await rateLimiter.limit("my-limit-key")
        if(!success){
            return res.status(429).json({ message: "Too many requests. Please try again later." });
        }
        next();
    }
    catch(error)
    {
        console.log("Error in rate limiter middleware:", error);
        next(error);
    }
};

export default RateLimiter;