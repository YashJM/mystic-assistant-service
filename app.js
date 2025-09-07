import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import morgan from "morgan";

dotenv.config();

//========== App & Base Config ==========
const app = express();
const PORT = Number(process.env.PORT || 8787);

/**
 * Comma-separated list of allowed front-end origins.
 * Example: CORS_ORIGINS="http://localhost:5173"
 */
const ORIGINS = (process.env.CORS_ORIGINS || "http://localhost:5173")
    .split(",")
    .map(s => s.trim());

// In future, If behind a reverse proxy (Heroku, Render, Nginx), use:
// app.set("trust proxy", 1);

// middlewares
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(
    cors({
        origin(origin, cb) {
            if (!origin) return cb(null, true);         // allow curl/postman
            cb(ORIGINS.includes(origin) ? null : new Error("CORS blocked"), true);
        },
    })
);

// Health check route
app.get("/heartbeat", (_req, res) => res.json({ ok: true }));

app.get("/api/links", (_req, res) => {
    res.json({
        email: "mistryyash100@gmail.com",
        github: "https://github.com/YashJM",
        linkedin: "https://www.linkedin.com/in/yashjmistry/",
        steam: "https://steamcommunity.com/id/YJMystic/",
        youtube: "https://www.youtube.com/@YJMystic",
        twitch: "https://www.twitch.tv/yjmystic"
    });
});

// ========== 404 Handler ==========
app.use((req, res) => {
    res.status(404).json({ error: "Not Found", path: req.originalUrl });
});

// TODO : Add error handling middleware

app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});
