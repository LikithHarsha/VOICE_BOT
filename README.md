# VoiceBot Buddy

A self-contained voice-enabled web app built to answer personal-style questions in a friendly way.

## What it is

- A browser-based voice bot with voice input and voice output.
- A fully local web app that does not require an API key.
- Designed to be easy for non-technical users.

## Features

- Start/Stop voice recording
- Type a question directly
- Automatic voice replies when supported
- Simple, human-style answers to the example questions

## How to run

### Option 1: Run with the Python backend

1. Create a virtual environment in the `vb` folder:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   python app.py
   ```

2. Open your browser and go to `http://127.0.0.1:5000`.
3. Click **Start Recording** or type a sample question and press **Send**.

### Option 2: Run as a static frontend only

1. Open `index.html` in a modern browser.
2. Click **Start Recording** and speak one of the sample questions.
3. Or type a question and press **Send**.

## Sample questions

- What should we know about your life story in a few sentences?
- What’s your #1 superpower?
- What are the top 3 areas you’d like to grow in?
- What misconception do your coworkers have about you?
- How do you push your boundaries and limits?

## Notes

- If voice recognition is unavailable, use the text input.
- This app uses browser APIs (`SpeechRecognition`, `speechSynthesis`) and is intended as a user-friendly interactive demo.
