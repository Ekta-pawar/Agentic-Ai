import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();
const app=express();
const ai=new GoogleGenAI({
    apiKey:process.env.Gemini_API_KEY
})
const main=async ()=>{
     const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Explain how AI works in a few words",
    });

    console.log(response.text);
}
main();

const port=process.env.PORT;
app.listen(port,()=>{
    console.log("HI");
});