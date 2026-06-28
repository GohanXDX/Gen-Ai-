# GEN AI API Calling

A simple web app that sends user input to a backend server and returns a response from the Gemini API.

## Features
- Frontend form to collect user input
- Express backend to handle requests
- Gemini API integration
- Environment-based API key configuration

## Project Structure
- `index.html` - frontend page
- `style.css` - styling
- `script.js` - frontend fetch logic
- `main.js` - Express server and Gemini API integration

## Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
3. Start the server:
   ```bash
   node main.js
   ```

## Usage
- Open the frontend in your browser
- Enter a prompt and click the button
- The server will send the prompt to Gemini and display the response

## Notes
- Keep your API key private and do not commit the `.env` file
