# SAST Demonstration Project

This project is a demonstration of **Static Application Security Testing (SAST)** using **GitHub CodeQL** in a CI/CD pipeline. The goal is to show how automated security scanning can analyze source code, identify vulnerabilities, and prevent insecure code from being merged into the main production branch.

This is created for a university assignment.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **CI/CD & SAST**: GitHub Actions & GitHub CodeQL

---

## Branching & Testing Strategy

This repository contains three main branches to demonstrate different pipeline behaviors:

1. **`main`** (Secure Base):
   - Contains a secure implementation of user registration, login, and profile.
   - Code is clean, follows safe Mongoose patterns, and avoids hardcoded secrets.
   - **Pipeline Behavior**: CodeQL scan **passes** successfully.

2. **`feature/admin-search`** (Intentionally Vulnerable Branch):
   - Implements an Admin Search feature but introduces several high-severity security issues:
     - **NoSQL Injection**: Unsanitized user query objects passed directly to database queries.
     - **Hardcoded Secret**: Admin API access keys stored directly in code.
     - **Command Injection**: Running unsanitized user inputs inside shell execution.
   - **Pipeline Behavior**: Opening a Pull Request from this branch to `main` will trigger CodeQL, which reports multiple critical and high security alerts, blocking the merge.

3. **`feature/user-settings`** (Secure Feature Branch):
   - Implements a user settings update and password change feature.
   - Fully sanitizes input, uses bcrypt correctly, and follows security best practices.
   - **Pipeline Behavior**: CodeQL scan **passes** successfully, and the PR is eligible for merging.

---

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd SAST-Demo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `.env` with your configuration:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/sast-demo
     JWT_SECRET=your_super_secret_jwt_key
     ```

4. **Run the Application**:
   - Start the local development server:
     ```bash
     npm start
     ```
