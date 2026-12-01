# 📝 Python Notes App

A simple and responsive Notes Application built using **Python Flask, HTML, CSS, JavaScript, and SQLite**.

This application allows users to create, save, view, and delete notes. Notes are stored in an SQLite database and remain available even after refreshing the page.

## 🚀 Features

- ✍️ Create and write notes.
- 💾 Save notes to an SQLite database.
- 📋 Display all saved notes.
- 🔄 Automatically load saved notes.
- 🗑️ Delete unwanted notes.
- ⚡ Dynamic updates without page refresh.
- 📱 Responsive and user-friendly interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Styling and design |
| JavaScript | Frontend interactions |
| Python | Backend programming |
| Flask | Web framework |
| SQLite | Database |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
Python-Notes-App/
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/moushminavaladi729-tech/Python-Notes-App.git
```

### 2. Navigate to the Project Folder

```bash
cd Python-Notes-App
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open in Browser

Visit:

http://127.0.0.1:5000

## 🗄️ Database

This application uses SQLite for storing notes.

The database file `notes.db` and its notes table are automatically created when the application starts.

Each note contains:
- ID – Unique identifier.
- Content – Text written by the user.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Retrieve all notes |
| POST | `/api/notes` | Save a new note |
| DELETE | `/api/notes/<id>` | Delete a note |

## 🔄 Application Workflow

1. User writes a note in the frontend.
2. JavaScript sends an HTTP POST request to the Flask backend.
3. Flask receives the note data.
4. The note is stored in the SQLite database.
5. The backend sends a response to the frontend.
6. JavaScript fetches and displays the updated notes.

## 🎯 Project Objective

The objective of this project is to understand:

- Frontend and backend communication.
- HTTP request and response handling.
- REST API basics.
- Python Flask development.
- Database connectivity and data storage.
- CRUD operations.

## 👩‍💻 Developer

**Moushmi Navaladi**

GitHub: [@moushminavaladi729-tech](https://github.com/moushminavaladi729-tech)

---

⭐ If you like this project, consider giving it a star!