from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

DATABASE = "notes.db"


# Connect to database
def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# Create database table
def create_table():
    conn = get_db_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Get all notes
@app.route("/api/notes", methods=["GET"])
def get_notes():
    conn = get_db_connection()
    notes = conn.execute(
        "SELECT * FROM notes ORDER BY id DESC"
    ).fetchall()
    conn.close()

    return jsonify([dict(note) for note in notes])


# Save a note
@app.route("/api/notes", methods=["POST"])
def add_note():
    data = request.get_json()

    if not data or not data.get("content", "").strip():
        return jsonify({"error": "Note cannot be empty"}), 400

    content = data["content"].strip()

    conn = get_db_connection()
    cursor = conn.execute(
        "INSERT INTO notes (content) VALUES (?)",
        (content,)
    )
    conn.commit()

    note_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "id": note_id,
        "content": content,
        "message": "Note saved successfully!"
    }), 201


# Delete a note
@app.route("/api/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    conn = get_db_connection()
    cursor = conn.execute(
        "DELETE FROM notes WHERE id = ?",
        (note_id,)
    )
    conn.commit()
    conn.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Note not found"}), 404

    return jsonify({"message": "Note deleted successfully!"})


if __name__ == "__main__":
    create_table()
    app.run(debug=True)