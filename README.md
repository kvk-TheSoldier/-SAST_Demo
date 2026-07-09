# SAST Gate Demonstration Project

This project is a university assignment demonstration of a **Static Application Security Testing (SAST) Gate** using **GitHub CodeQL** in a CI/CD pipeline. 

The goal is to simulate a realistic software development workflow where developers create feature branches, open Pull Requests (PRs), and GitHub automatically decides whether the PR is allowed to merge based on CodeQL security findings.

---

## Workflow Demonstration

```
Developer creates feature branch
       │
       ▼
Implements a new feature
       │
       ▼
Opens a Pull Request (PR) to 'main'
       │
       ▼
GitHub Actions automatically triggers CodeQL scan
       │
       ├──► ❌ High/Critical severity issues found:
       │      • Status check FAILS.
       │      • Branch Protection blocks merge.
       │      • Result: PR cannot be merged.
       │
       └──► ✅ No High/Critical issues found:
              • Status check PASSES.
              • Branch Protection permits merge.
              • Result: PR is mergeable!
```

---

## Project Structure

```
SAST-Demo/
│
├── app.js                 # Express application setup
├── package.json           # Node.js dependencies
├── .gitignore             # Git ignored files (.env, node_modules)
├── .env.example           # Reference environmental variables configuration
├── README.md              # Project documentation & walkthrough
│
├── config/
│     └── db.js            # MongoDB connection configuration
├── controllers/
│     ├── authController.js   # User registration & login handlers
│     ├── userController.js   # User settings & profile handlers
│     └── adminController.js  # Admin actions (vulnerable endpoints in feature branch)
├── middleware/
│     └── authMiddleware.js   # JWT verification middleware
├── models/
│     └── User.js          # Mongoose schema for User database model
├── routes/
│     ├── auth.js          # Authorization routing
│     ├── user.js          # User routing
│     └── admin.js         # Admin routing
│
└── .github/
      └── workflows/
            └── codeql.yml # GitHub Actions CodeQL analysis workflow
```

---

## Branching & SAST Demonstration Strategy

This repository is set up with three branches to showcase different pipeline outcomes:

### 1. `main` (Secure Base)
* **Status**: **Secure**.
* **Description**: Contains the core registration, login, and profile fetching logic. Built securely using Mongoose queries, input validation, and password hashing (via `bcryptjs`).
* **CodeQL Result**: **PASSES**.

### 2. `feature/admin-search` (Intentionally Vulnerable Branch)
* **Status**: **Vulnerable**.
* **Description**: Simulates a developer implementing an admin search utility but introducing high-severity vulnerabilities:
  1. **NoSQL Injection**: Unsanitized user inputs passed directly into Mongoose queries.
  2. **Command Injection**: Unsanitized string parameters executed directly inside system shell execution (`child_process.exec`).
  3. **Hardcoded Secret**: Plaintext API credentials stored directly in controller code.
* **CodeQL Result**: **FAILS** (Blocks Pull Request merge).

### 3. `feature/user-settings` (Secure Feature Branch)
* **Status**: **Secure**.
* **Description**: Simulates a developer adding profile updates and password changes. Fully sanitizes input types and validates strings safely.
* **CodeQL Result**: **PASSES** (Allows Pull Request merge).

---

## GitHub Configuration: Setting up the SAST Gate

To enforce the SAST Gate in your GitHub Repository, configure the following settings:

### Step 1: Add the CodeQL Workflow
Ensure `.github/workflows/codeql.yml` exists on your `main` branch. This workflow executes CodeQL scanning automatically on every pull request to `main`.

### Step 2: Configure Branch Protection Rules on GitHub
1. Go to your repository on GitHub.com.
2. Click on **Settings** (gear icon) -> **Branches** (in the left-hand sidebar).
3. Click **Add branch protection rule** (or click **Edit** next to an existing rule for `main`).
4. Set the **Branch name pattern** to `main`.
5. Check the following options:
   * **Require a pull request before merging**: This forces developers to open a PR.
   * **Require status checks to pass before merging**: This prevents merging if tests or scans fail.
6. In the search box under **Status checks that must pass before merging**, search for and select:
   * `Analyze (javascript-typescript)`
   *(Note: This check will appear in the search box only after the CodeQL workflow has run at least once on the repository).*
7. Check **Require branches to be up to date before merging** (optional, but recommended).
8. Click **Create** or **Save changes** at the bottom of the page.

---

## Local Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   * Copy the example configuration to a local `.env` file:
     ```bash
     cp .env.example .env
     ```
   * Open the `.env` file and configure your port, MongoDB URI, and JWT Secret:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/sast-demo
     JWT_SECRET=your_super_secret_jwt_key
     ```

3. **Run the Server**:
   ```bash
   npm start
   ```
