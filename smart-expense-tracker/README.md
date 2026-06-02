# 📊 Smart Expense Tracker

A state-of-the-art full-stack personal finance web application featuring a modern fintech-inspired design system. Built with a premium Blue and White glassmorphic layout, the tracker facilitates real-time income logs, expense limits, automated diagnostics, hands-free Web Speech voice command capture, and simulated OCR receipt scanners.

Deployed seamlessly with an Express.js backend hosted on **Zoho Catalyst Serverless Functions**, persistent **Firebase Firestore** storage, secure **Firebase Authentication**, and a clean HTML5/CSS3/Vanilla JS frontend hosted on **Netlify**.

---

## 🚀 Key Features

* **Visual Analytics Dashboard**: Displays Net Balance, Income, Expenses, and Savings charts instantly via interactive Chart.js widgets.
* **🎤 Hands-Free Voice Tracking**: Powered by the native Web Speech API. Instantly parse entries: *"Spent 45 dollars on groceries"* -> populates category, amount, and title automatically.
* **📷 OCR Bill Scan Simulation**: Upload any receipt and experience automatic metadata extraction (amounts, dates, categories) in under 2 seconds.
* **🎯 Category Budget Ceilings**: Set category budgets and track progress. Dynamic UI meters flash warnings and change colors when exceeding 70% or 90% bounds.
* **🩺 Financial Health Diagnostician**: Computes a dynamic rating (out of 100) based on savings percentages, ledger completeness, and deficit triggers.
* **🌓 Persistent Dark Mode Toggle**: Smoothly transitions color variables between standard clean layout and vibrant neon glowing cards.
* **📄 CSV & PDF Exports**: Download structured CSV ledgers or print beautifully formatted PDF summaries with standard system handlers.
* **⚡ Double-Mode Backend Resilience**: Real-time syncing with Google Firebase Admin SDK, falling back automatically to an interactive **Mock Database** in-memory if credentials are not yet supplied.

---

## 📂 Project Structure

```text
smart-expense-tracker/
│
├── frontend/
│   ├── index.html          # Dynamic Landing Page
│   ├── login.html          # Authentication Log In
│   ├── register.html       # Authentication Register
│   ├── dashboard.html      # Central Analytics Dashboard
│   ├── add-expense.html    # Voice & OCR Expense Logger
│   ├── add-income.html     # Revenue stream Logger
│   ├── reports.html        # Interactive Reports, PDF & CSV Exports
│   ├── budget.html         # Budget Limit Configurator
│   ├── profile.html        # Preferences & Diagnostics Tracker
│   ├── settings.html       # Theme controls & System monitors
│   │
│   ├── css/
│   │   └── style.css       # Cohesive Blue & White Glassmorphism Styling
│   │
│   └── js/
│       ├── config.js       # Endpoints & SDK properties
│       ├── auth.js         # Client authentication routing
│       ├── api.js          # Unified Fetch Client
│       ├── theme.js        # Theme manager with LocalStorage cache
│       ├── voice.js        # Speech-to-text NLP RegExp parser
│       └── ui.js           # Toast alerts, menus, and visual progress
│
├── backend/
│   ├── functions/
│   │   └── api/            # Serverless advancedio source root
│   ├── routes/
│   │   ├── auth.js         # Auth routes
│   │   ├── transactions.js # CRUD ledger routes
│   │   ├── budgets.js      # Budget targets routes
│   │   ├── reports.js      # Aggregation & Trend routers
│   │   └── profile.js      # User Profile parameters
│   ├── middleware/
│   │   └── auth.js         # Token JWT verify middleware
│   ├── firebase/
│   │   └── admin.js        # Firebase admin cert initializer
│   ├── server.js           # Express runner (Standalone/Catalyst compatible)
│   ├── catalyst.json       # Advanced I/O Zoho Function mappings
│   └── package.json        # Node manifest dependencies
│
├── netlify.toml            # Netlify publish folder bindings
└── README.md               # User Documentation Manual
```

---

## 🛠️ Installation & Standalone Execution

### 1. Clone and Install Backend Dependencies
Navigate to the backend directory and install required libraries:
```bash
cd smart-expense-tracker/backend
npm install
```

### 2. Configure Environment Variables (Optional)
To use real Firebase databases instead of the automatic Mock Mode, create a `.env` file under the `backend/` folder:
```env
PORT=5000
FIREBASE_PROJECT_ID=your-project-id
# Option A: Stringified service account JSON
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"...","private_key":"..."}
```
*Note: If no variables are set, the server logs a warning and successfully boots up in **Mock Mode**, pre-populated with visual mockup details!*

### 3. Launch Local Express Server
Run the local direct backend server:
```bash
npm run dev
```
The server spins up at `http://localhost:5000`. You can ping `http://localhost:5000` to confirm its active state.

### 4. Serve the Frontend static site
You can open `frontend/index.html` directly in any web browser, or use a local static server like Live Server (VS Code) or `npx serve frontend/` to test it immediately.

---

## ⚡ Zoho Catalyst Serverless Function Deployment

Zoho Catalyst allows hosting Express applications using **Advanced I/O Functions**.

### 1. Install Catalyst CLI
Install Zoho Catalyst globally on your system:
```bash
npm install -g zcatalyst-cli
```

### 2. Authenticate CLI
Log into your Zoho developer account:
```bash
catalyst login
```

### 3. Initialize Project
Bind the folder to your active Catalyst project:
```bash
catalyst init
```
* Select your active project.
* When asked to initialize folders, choose **Functions** only, and bind to the existing `backend` directory.

### 4. Run Locally inside Catalyst Sandbox
To test advanced I/O routing using the Catalyst simulator:
```bash
catalyst serve
```
This serves the API endpoint locally at `http://localhost:3000/server/api/`.

### 5. Deploy to Catalyst Cloud
Upload and host your backend in the cloud serverless space:
```bash
catalyst deploy
```

---

## ☁️ Netlify Frontend Static Deployment

The frontend folder is configured for seamless deployment to **Netlify**.

### 1. Verify netlify.toml Settings
Ensure `netlify.toml` in the project root correctly maps the publish folder:
```toml
[build]
  publish = "frontend"
```

### 2. Deployment Steps
* **Continuous Integration (GitHub)**: Simply push your repository to GitHub, link it on your Netlify dashboard, set the base directory to `smart-expense-tracker` and the publish directory to `frontend/`. Netlify handles deployment on every commit.
* **Netlify CLI (Manual)**:
  ```bash
  npm install -g netlify-cli
  netlify login
  netlify deploy --prod --dir=frontend
  ```

---

## 🎤 Voice command templates

When using **Record Voice Entry** inside the Add Expense tab, try standard speech commands:
* *"Spent 45 dollars on lunch"* -> Title: "Lunch", Amount: 45, Category: "Food"
* *"Paid rent of 1200 dollars"* -> Title: "Rent", Amount: 1200, Category: "Housing"
* *"Spent 12.50 on uber taxi"* -> Title: "Uber Taxi", Amount: 12.5, Category: "Transportation"

---

## 📄 License & Technical Standards

Designed following premium fintech responsive principles. Code structure uses semantic markup and lightweight modular handlers. Created for pair programming evaluations in 2026.
