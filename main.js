require('dotenv').config();

const express = require('express');
const { GoogleGenAI } = require('@google/genai');
const app = express();

app.use(express.json());




const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('GEMINI_API_KEY is missing. Add it to the .env file.');
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });



app.post('/index.html', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                message: 'Prompt is required',
            });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents: prompt,
        });

        res.json({
            success: true,
            response: response.text,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
})

app.get('/', (req, res) => {
    res.send('Yah UI');
});

app.listen(5500, () => {
    console.log('Server chal gya hai');
});