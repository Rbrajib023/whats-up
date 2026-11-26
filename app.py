
from flask import Flask, request, jsonify, render_template
from ai_module import generate_text_with_conversation
from prompts import SYSTEM_PROMPT

app = Flask(__name__)

conversation_history = [
    {
        "role": "system",
        "content": SYSTEM_PROMPT
    }
]

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"error": "Empty message"}), 400

    conversation_history.append({
        "role": "user",
        "content": user_message
    })

    ai_response = generate_text_with_conversation(
        conversation_history
    )

    conversation_history.append({
        "role": "assistant",
        "content": ai_response
    })

    return jsonify({"response": ai_response})


if __name__ == "__main__":
    app.run(debug=True)
