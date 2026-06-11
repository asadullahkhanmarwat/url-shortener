import express from "express";
import urlRoute from "./routes/url.js";
import { connectToMongoDb } from './connection.js'
import URL from './models/url.js'
import path from "node:path";
import staticRoute from "./routes/statisRouter.js";

connectToMongoDb(process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 9000;

app.use(express.static(path.resolve("./public"))); //to connect CSS

app.set("view engine", "ejs");  //embedded JS there are also , pug , handlebar            

//app.set("fixed", path.resolve(foldername)) 
  app.set("views", path.resolve('./views'));  //e.g; => app.set("views", path.resolve(./pages))

// app.get("/homepage", async (req, res) => {
//     const allUrls = await URL.find({});
//     return res.render('home',{ urls: allUrls });     
// })

//middlewares
app.use(express.json()); // accept raw json data
app.use(express.urlencoded({ extended: false })); // says also accept form data

//routes middleware
app.use('/url', urlRoute); //is route pr form POST krna ha :: shuru ma staticRoute Form Submit kro thu ye route chlta ha
app.use('/', staticRoute); 



//start the server and listen it on PORT
app.listen(PORT, () => console.log(`Server Started ar PORT: ${PORT}`));