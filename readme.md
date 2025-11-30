👨‍🍳 Interactive Recipe Finder

A dynamic Single Page Application (SPA) built with vanilla HTML, CSS, and JavaScript. This project allows users to search for recipes based on ingredients and view detailed cooking instructions, developed as part of the Xamaxis Internship evaluation.

🚀 Features

Ingredient Search: Users can input ingredients to find matching recipes.

API Integration: Real-time data fetching using the TheMealDB API.

Asynchronous Handling: Implements async/await for efficient data fetching with visual loading states.

Responsive Grid Layout: Search results are displayed in a clean, responsive grid adaptable to mobile and desktop.

Detail View: A dynamic modal (popup) displays full recipe instructions, ingredients, and measurements.

🛠️ Tech Stack

HTML5: Semantic structure and layout.

CSS3: Flexbox and CSS Grid for responsive design; custom modal styling.

JavaScript (ES6+): DOM manipulation, Fetch API, and Event Handling.

⚙️ Installation & Setup

Follow these steps to set up and run the project locally.

1. Clone the Repository

Open your terminal and run the following command:

git clone [https://github.com/](https://github.com/)[YOUR_USERNAME_HERE]/recipe-finder.git
cd recipe-finder


2. Run the Application

Since this project uses the Fetch API, it is highly recommended to run it on a local server to avoid CORS (Cross-Origin Resource Sharing) issues that can occur when opening files directly from the file system.

Option A: Using VS Code Live Server (Recommended)

Open the project folder in Visual Studio Code.

Install the Live Server extension by Ritwick Dey.

Right-click on index.html in the file explorer.

Select "Open with Live Server".

Option B: Using Python (If VS Code is not available)
If you have Python installed, you can launch a simple HTTP server from your terminal:

# For Python 3
python -m http.server 8000


Then, open your browser and navigate to: http://localhost:8000

Option C: Direct File Open
You can try double-clicking index.html to open it in your browser.
Note: If the search function does not return results or you see network errors in the console, please use Option A or Option B.

🔑 API Configuration

This project utilizes TheMealDB API.

Endpoint Used: https://www.themealdb.com/api/json/v1/1/

API Key: This project uses the public/test API key provided by TheMealDB (1).

Setup: No additional configuration or .env file is required. The API key is integrated directly into the fetch requests.

📂 Project Structure

/recipe-finder
├── index.html      # Main HTML structure and layout
├── style.css       # Styles for the grid system, cards, and modal
├── script.js       # Core logic: API fetching, DOM manipulation, event listeners
└── README.md       # Project documentation and setup guide


✅ Evaluation Checklist

This project fulfills the following internship assignment requirements:

[x] API Integration: Fetches data dynamically from a public API.

[x] Ingredient Search: Filters recipes based on user input.

[x] Asynchronous Handling: Uses fetch() with async/await and loading indicators.

[x] Search Results Display: Shows title, description (image), and layout in a grid.

[x] Detail View: Implements a modal window for detailed recipe instructions.