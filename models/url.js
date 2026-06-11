import mongoose from "mongoose";
import { timeStamp } from "node:console";
import { type } from "node:os";

//Schema - Structure
const urlSchema = mongoose.Schema({

    shortId: {
        type: String,
        required: true,
        unique: true,
    },

    redirectURL: { type: String, required: true,},

    visitHistory: [
        { timeStamp: { type: Number } }
    ],


}, { timeStamp: true })

//Model
const URL = mongoose.model("url", urlSchema)
export default URL;