import { limiter } from "./upstash.js";

export async function rateLimit(req, res, next) {
  try {
    const { success } = await limiter.limit(req.ip);

    if (!success) {
      return res.status(429).send("Too many requests, please try again later.");
    }

    next();
  } catch (error) {
    res.status(500).send("Error processing rate limit");
  }
}