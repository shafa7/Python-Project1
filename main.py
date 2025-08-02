from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)  # Allow access from HTML frontend

@app.route("/play", methods=["POST"])
def play():
    yourchoice = request.json["choice"]
    yourdict = {"w": -1, "g": 0, "s": 1}
    reversedict = {-1: "Water 💧", 1: "Snake 🐍", 0: "Gun 🔫"}

    you = yourdict[yourchoice]
    computer = random.choice([-1, 0, 1])

    if computer == you:
        result = "It's a tie!"
    elif computer == 1 and you == -1:
        result = "You lose!"
    elif computer == 1 and you == 0:
        result = "You win!"
    elif computer == 0 and you == -1:
        result = "You win!"
    elif computer == 0 and you == 1:
        result = "You lose!"
    elif computer == -1 and you == 0:
        result = "You lose!"
    elif computer == -1 and you == 1:
        result = "You win!"
    else:
        result = "Something went wrong."

    return jsonify({
        "your_choice": reversedict[you],
        "computer_choice": reversedict[computer],
        "result": result
    })

if __name__ == "__main__":
    app.run(debug=True)
