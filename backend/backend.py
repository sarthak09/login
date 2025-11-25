try:
    from flask import Flask, request, jsonify
    from flask_cors import CORS
    from auth.hash import hash_password, verify_password
    from auth.validators import is_valid_email, is_strong_password
    from auth.jwt_handler import create_token, verify_token
    from utils.file_ops import load_users, save_users
    from utils.token_blacklist import blacklist_token, is_token_blacklisted
except ImportError as e:
    print("Missing dependency:", e)
    raise SystemExit(1)

app = Flask(__name__)
CORS(app)

@app.route("/signup", methods=["POST"])
def signup():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")
        name = data.get("name")
        address1 = data.get("address1")
        address2 = data.get("address2")
        city = data.get("city")
        state = data.get("state")
        zip = data.get("zip")

        if not email or not password:
            return jsonify({"error": "Email & password required"}), 400

        if not is_valid_email(email):
            return jsonify({"error": "Invalid email"}), 400

        if not is_strong_password(password):
            return jsonify({"error": "Weak password"}), 400

        users = load_users()

        if any(u["email"] == email for u in users["users"]):
            return jsonify({"error": "Email already in use"}), 409

        hashed = hash_password(password)
        users["users"].append({"email": email, "password": hashed, "name": name, "address1": address1, "address2": address2, "city": city, "state": state, "zip": zip})
        save_users(users)

        return jsonify({"success": True}), 201

    except Exception as e:
        print("Server error:", e)
        return jsonify({"error": "Internal server error", "success": False}), 500


@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({"error": "Email & password required"}), 400

        users = load_users()
        user = next((u for u in users["users"] if u["email"] == email), None)

        if not user or not verify_password(password, user["password"]):
            return jsonify({"error": "Invalid credentials"}), 401

        token = create_token(email)
        return jsonify({"success": True, "token": token, "name": users['users'][0]['name']}), 200

    except Exception as e:
        print("Login error:", e)
        return jsonify({"error": "Internal server error","success": False}), 500


@app.route("/signout", methods=["POST"])
def signout():
    try:
        token = request.headers.get("Authorization")
        if not token:
            return jsonify({"error": "Token required"}), 400

        token = token.replace("Bearer ", "")

        blacklist_token(token)
        return jsonify({"success": True}), 200

    except Exception as e:
        print("Logout error:", e)
        return jsonify({"error": "Internal server error", "success": False}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)
    print("🚀 Server running on http://localhost:5000")