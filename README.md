# Mood Journal - AI-Powered Emotion Tracker

This repository contains the code for a full-stack Mood Journal application with AI-powered sentiment analysis. The application allows users to write journal entries, get their mood analyzed by AI, and visualize their mood trends over time.

## Project Structure

The project is divided into two main parts:

- `backend/`: Contains the Flask API and SQLite database.
- `frontend/`: Contains the HTML, CSS, and JavaScript for the user interface.

## Features

- **Journal Entry**: Write and save daily journal entries.
- **AI Sentiment Analysis**: Get instant mood analysis (Positive, Negative, Neutral) for each entry.
- **Mood Trends Visualization**: View your emotional journey over time with interactive charts.
- **Recent Entries**: Quickly review your latest journal entries.
- **Beginner-Friendly**: Designed to be easy to understand and extend, with minimal AI math and clear CRUD operations.

## Setup and Local Development (VS Code)

Follow these steps to set up and run the Mood Journal application on your local machine using VS Code.

### Prerequisites

- **Python 3.8+**: [Download Python](https://www.python.org/downloads/)
- **pip**: Python package installer (usually comes with Python)
- **Node.js & npm (or yarn)**: [Download Node.js](https://nodejs.org/en/download/) (for frontend development tools, though not strictly required for this simple frontend)
- **VS Code**: [Download VS Code](https://code.visualstudio.com/download)
- **Git**: [Download Git](https://git-scm.com/downloads)

### 1. Clone the Repository

Open your terminal or VS Code's integrated terminal and run:

```bash
git clone <repository_url>
cd mood-journal-vscode
```

*(Replace `<repository_url>` with the actual URL of your Git repository if you are hosting this project.)*

### 2. Backend Setup (Flask API)

Navigate to the `backend` directory:

```bash
cd backend
```

#### Create a Virtual Environment

It's highly recommended to use a virtual environment to manage dependencies.

```bash
python -m venv venv
```

#### Activate the Virtual Environment

- **macOS/Linux:**
  ```bash
  source venv/bin/activate
  ```
- **Windows (Command Prompt):**
  ```bash
  venv\Scripts\activate.bat
  ```
- **Windows (PowerShell):**
  ```bash
  venv\Scripts\Activate.ps1
  ```

#### Install Dependencies

```bash
pip install -r requirements.txt
```

#### Run the Flask Application

```bash
python src/main.py
```

The Flask backend will start, typically running on `http://127.0.0.1:5000`. You will see output in your terminal indicating the server is running.

### 3. Frontend Setup (HTML/CSS/JS)

The frontend is a static HTML/CSS/JavaScript application. No special build steps are required.

Navigate to the `frontend` directory:

```bash
cd ../frontend
```

#### Open in Browser

You can open the `index.html` file directly in your web browser, but for full functionality (making API calls to the backend), it's best to access it via the Flask server.

When the Flask backend is running, it serves the `index.html` and other static files from the `frontend` directory. So, simply navigating to `http://127.0.0.1:5000` (or whatever address your Flask app is running on) in your browser will load the frontend.

### 4. Using the Application

1. Open your web browser and go to `http://127.0.0.1:5000`.
2. Write your journal entry in the provided text area.
3. Click 


the "Analyze My Mood" button.
4. See the sentiment analysis result and how it updates your mood trends chart and recent entries.

### VS Code Tips

- **Python Extension**: Install the Python extension for VS Code for linting, debugging, and IntelliSense.
- **Run and Debug**: You can configure `launch.json` in VS Code to run and debug the Flask application directly from the editor.
- **Integrated Terminal**: Use VS Code's integrated terminal (`Ctrl+\` or `Cmd+\`) to run all commands.

## Deployment

This application can be deployed to various platforms that support Python/Flask applications and static file serving. The provided `requirements.txt` lists all Python dependencies.

## Contact

For any questions or issues, please open an issue in the GitHub repository or contact the developer.


