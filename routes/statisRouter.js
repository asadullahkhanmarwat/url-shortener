import express from 'express';
import URL from '../models/url.js'
const router = express.Router();


router.get('/', async (req,res) =>{
const allUrls = await URL.find({});  //<- fetch all from MongoDB  
return res.render("home", {
    urls : allUrls
});
})


export default router;
