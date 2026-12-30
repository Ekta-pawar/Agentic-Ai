import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { ChatGoogle } from "@langchain/google";

dotenv.config();
const app=express();

// app.use(express.json());
// const main=async ()=>{
//      const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash",
//       contents: "hi",
//     });
// console.log(response.text);
// }
// main();
// const ai=new GoogleGenAI({
//     apiKey:process.env.Gemini_API_KEY
// })

//Project 1

// app.post("/chat", async (req, res) => {
//     try {
//         const { prompt } = req.body;
       

//         if (!prompt) {
//             return res.status(400).json({
//                 message: "Prompt is required"
//             });
//         }

//         const result = await ai.models.generateContent({
//             model: "gemini-2.5-flash",
//             contents: prompt
//         });

//         return res.status(200).json({
//             response: result.text
//         });

//     } catch (error) {
//         console.error("Gemini API Error:", error);

//         return res.status(500).json({
//             message: "Something went wrong",
//             error: error.message
//         });
//     }
// });

app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;
    const ai = new ChatGoogle({
      model: "gemini-2.5-flash",
      temperature: 0.7,
    });
    const result = await ai.invoke(prompt);
    return res.json(result.content);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
