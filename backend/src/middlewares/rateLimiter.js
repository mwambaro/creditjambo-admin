import rateLimit from 'express-rate-limit';

// Create and export the limiter instance directly
const apiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 100, // limit each IP to 100 requests per minute
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false,  // Disable `X-RateLimit-*` headers
});

export default apiLimiter;
