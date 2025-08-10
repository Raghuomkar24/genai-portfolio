from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
import os

app = Flask(__name__)
CORS(app)  # Allow frontend to call backend

# Load API key from environment variable
openai.api_key = os.getenv("OPENAI_API_KEY")

@app.route("/generate", methods=["POST"])
def generate_ideas():
    try:
        data = request.json
        skills = data.get("skills", "")
        domain = data.get("domain", "")
        goals = data.get("goals", "")

        if not openai.api_key:
            raise ValueError("OpenAI API key not found. Set OPENAI_API_KEY environment variable.")

        prompt = f"""
        You are an AI assistant. Suggest 5 creative project ideas for someone with skills in:
        Skills: {skills}
        Domain: {domain}
        Goals: {goals}
        Format the response as a numbered list.
        """

        # OpenAI API call
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful assistant for project brainstorming."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.8,
            max_tokens=300
        )

        ideas = response.choices[0].message["content"].strip()
        return jsonify({"ideas": ideas})

    except Exception as e:
        print("ERROR:", str(e))  # Logs actual error in terminal
        return jsonify({"error": "Failed to generate ideas"}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
