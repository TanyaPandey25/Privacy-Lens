**Project Title- TruthLens: Privacy Risk & Dark Pattern Detector**

👩🏻‍💻 **Problem Statement-**
->Modern websites often use complex legal language and "Dark Patterns" to trick users into giving up their personal data.
->Hidden Risks: Privacy policies are too long for average users to read.
->Deceptive Design: Websites use urgency (e.g., "offer expires soon") to force quick decisions.
->Data Lack of Transparency: Users often don't know if their data is being tracked or sold to third parties.

👩🏻‍💻 Solution Overview-
TruthLens is a Chrome Extension designed to bring transparency back to the user. It scans the active webpage's content and identifies specific keywords related to privacy threats and deceptive marketing. By communicating with a dedicated Flask backend, it provides a simplified safety score and highlights the exact risky terms on the page to alert the user.

👩🏻‍💻 Key Features-
->Real-Time DOM Scanning: Uses the TreeWalker API to traverse and analyze text nodes without breaking the website's layout or functionality.
->Dynamic Highlighting: Automatically marks risky keywords (e.g., "track", "cookies", "limited time") in yellow for immediate visibility.
->Risk Scoring System: Provides a calculated safety rating (HIGH, MEDIUM, or LOW) based on the frequency of detected patterns.
->Safety Tips: Offers actionable advice, such as checking cookie settings or reading privacy permissions, based on the scan results.
->Clean Dashboard: A user-friendly popup interface for quick analysis at the click of a button.

👩🏻‍💻 Tech Stack Used-
-> Frontend: HTML5, CSS3 (Flexbox), JavaScript (Chrome Extension API).
-> Backend: Python 3.x, Flask.
-> Communication: RESTful API (JSON) and Asynchronous Messaging.

🪄 How to Run the Project-
1. Backend Setup
➡️ Navigate to the project directory.
➡️ Install the required Python libraries: pip install flask flask-cors
➡️ Run the Flask server: python app.py

2. Extension Setup (Frontend)
➡️ Open Chrome and go to chrome://extensions/.
➡️ Enable "Developer mode" in the top right corner.
➡️ Click on "Load unpacked".
➡️ Select the folder containing your extension files (manifest.json, popup.html, etc.).
➡️ Pin the TruthLens extension to your browser bar.

3. Usage
➡️ Visit any website.
➡️ Click the TruthLens icon and press "Analyze".
➡️ View the results in the popup and see the highlighted text on the page!

