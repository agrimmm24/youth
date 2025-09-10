import os
import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS
from cryptography.fernet import Fernet
import google.generativeai as genai
from datetime import datetime
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Get environment variables
FERNET_KEY = os.getenv("FERNET_KEY")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

# Ensure we always have a Fernet key for encryption
if not FERNET_KEY:
    # Auto-generate a key so the app can still run locally
    FERNET_KEY = Fernet.generate_key().decode()

# Validate or fallback-generate Fernet key
try:
    fernet = Fernet(FERNET_KEY.encode())
except Exception:
    # Invalid key present in env; generate a valid one
    FERNET_KEY = Fernet.generate_key().decode()
    fernet = Fernet(FERNET_KEY.encode())

# Configure Gemini if an API key is present; otherwise use a safe fallback
USE_FAKE_AI = False
if GOOGLE_API_KEY:
    genai.configure(api_key=GOOGLE_API_KEY)
else:
    USE_FAKE_AI = True

# Flask setup
app = Flask(__name__)
CORS(app)

# SQLite setup
DB_FILE = "mental_wellness.db"

conn = sqlite3.connect(DB_FILE, check_same_thread=False)
c = conn.cursor()

# Create tables
c.execute('''CREATE TABLE IF NOT EXISTS mood_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    mood TEXT,
    note TEXT,
    created_at TEXT
)''')

c.execute('''CREATE TABLE IF NOT EXISTS conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    message TEXT,
    bot_response TEXT,
    created_at TEXT
)''')

conn.commit()

# Routes
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/resources", methods=["GET"])
def resources():
    return jsonify({
        "helplines": [
            {"name": "NIMHANS Helpline", "phone": "+91-80-46110007"},
            {"name": "AASRA", "phone": "+91-9820466726"}
        ],
        "self_help": [
            "Practice mindfulness daily",
            "Maintain a journal",
            "Talk to trusted friends/family"
        ]
    })

@app.route("/mood", methods=["POST"])
def log_mood():
    data = request.json
    user_id = data.get("user_id")
    mood = fernet.encrypt(data.get("mood", "").encode()).decode()
    note = fernet.encrypt(data.get("note", "").encode()).decode()

    c.execute("INSERT INTO mood_logs (user_id, mood, note, created_at) VALUES (?, ?, ?, ?)",
              (user_id, mood, note, datetime.utcnow().isoformat()))
    conn.commit()

    return jsonify({"status": "saved"})

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_id = data.get("user_id")
    user_message = data.get("message") or ""

    bot_reply = None
    if not USE_FAKE_AI:
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
            response = model.generate_content(user_message)
            # Some SDK versions return candidates; ensure we extract text safely
            bot_reply = getattr(response, "text", None) or getattr(response, "candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
            if not bot_reply:
                bot_reply = "Thanks for your message. How are you feeling right now? Want to try a 1‑min breathing break or journaling?"
        except Exception as e:
            # Fall back to a friendly message if the AI call fails
            bot_reply = "Thanks for sharing. I couldn't reach the AI right now, but I'm here to listen. Want to try a breathing break or journaling?"
    else:
        # Local fallback when GOOGLE_API_KEY is not set
        bot_reply = "Thanks for sharing: " + user_message.strip() + ". How are you feeling right now? You can also try a 1‑min breathing break or journal your thoughts."

    # Encrypt before saving
    try:
        enc_msg = fernet.encrypt(user_message.encode()).decode()
        enc_reply = fernet.encrypt(bot_reply.encode()).decode()
        c.execute("INSERT INTO conversations (user_id, message, bot_response, created_at) VALUES (?, ?, ?, ?)",
                  (user_id, enc_msg, enc_reply, datetime.utcnow().isoformat()))
        conn.commit()
    except Exception:
        # If persistence fails, still return a response to the client
        pass

    return jsonify({"response": bot_reply})

@app.route("/history/<user_id>", methods=["GET"])
def history(user_id):
    c.execute("SELECT message, bot_response, created_at FROM conversations WHERE user_id = ? ORDER BY id DESC LIMIT 10", (user_id,))
    rows = c.fetchall()
    history = []
    for msg, reply, ts in rows:
        history.append({
            "message": fernet.decrypt(msg.encode()).decode(),
            "bot_response": fernet.decrypt(reply.encode()).decode(),
            "created_at": ts
        })
    return jsonify(history)

if __name__ == "__main__":
    # Bind to all interfaces so the frontend can reach it reliably
    app.run(host="0.0.0.0", port=5000, debug=False)