import { timeStamp } from 'node:console';
import URL from '../models/url.js';  // we perform CRUD through model e.g; URL
import { nanoid } from 'nanoid';


export const handleGenerateShortUrl = async (req, res) => {
    const body = req.body; //fronted ka data as a body available huga
    console.log(body);
    console.log(req.query);
    const allUrls = await URL.find({});

    if (!body) return res.status(404).json({ msg: "URL is required" })
    const existing = await URL.findOne({ redirectURL: body.url })
    // if (existing) {
    //     return res.render('home', { id: existing.shortId, urls: allUrls, message: "URL is already shortened" });
    // }

    const shortID = nanoid(8);
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.render('home', { id: shortID, urls: allUrls });
}


export const handleGetUrlById = async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: { timeStamp: Date.now() }
            }
        });

    if (!entry) {
        return res.status(404).json({ error: "Short Url Not Found" })
    }
    res.redirect(entry.redirectURL);


}
export const handleGetAnalytics = async (req, res) => {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId })
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}





