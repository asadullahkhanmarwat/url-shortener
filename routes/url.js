import User from '../models/url.js'
import express from "express";
import {
    handleGenerateShortUrl,
    handleGetUrlById,
    handleGetAnalytics
} from '../controllers/url.js'


const router = express.Router();

router.post("/", handleGenerateShortUrl);
router.get("/:shortId", handleGetUrlById);
router.get("/analytics/:shortId", handleGetAnalytics);


export default router;