<div align="center">

# 🛡️ SmartPay Guardian

### AI-Powered Intent-Aware Payment Protection System

**Built for SBI Hackathon 2026**

[![React](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge&logo=react)]()
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js)]()
[![Express](https://img.shields.io/badge/Framework-Express-black?style=for-the-badge&logo=express)]()
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue?style=for-the-badge&logo=postgresql)]()
[![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)]()

</div>

---

# 📌 Overview

SmartPay Guardian is an AI-powered digital payment protection system designed to prevent fraud **before money leaves the customer's account**.

Unlike traditional banking applications that only authenticate users using PINs, OTPs, or biometrics, SmartPay Guardian understands **customer intent**, detects scams in real time, and provides proactive protection against accidental transfers, phishing attacks, social engineering scams, and payment fraud.

---

# 🚨 Problem Statement

Today's digital banking systems verify **who** is making the payment, but they do **not verify whether the customer actually intended to make that payment.**

Customers frequently lose money because of:

- Wrong beneficiary selection
- Extra-zero typing mistakes
- UPI scams
- Fake customer care fraud
- Remote access scams
- Social engineering attacks

Most existing systems detect fraud **after** money has already been transferred.

---

# 💡 Our Solution

SmartPay Guardian introduces an **AI Intent Verification Layer** that evaluates every payment before execution.

The system analyzes:

- Customer behavior
- Payment history
- Beneficiary relationship
- Transaction context
- Device information
- Location
- AI Risk Signals

before deciding whether a transaction is safe.

---

# ✨ Key Features

## 🧠 AI Intent Verification
Determines whether a transaction matches the customer's genuine payment intention.

---

## 👤 Wrong Beneficiary Detection
Detects accidental recipient selection and recommends the correct beneficiary before payment.

---

## 💰 Smart Amount Verification
Identifies abnormal payment amounts caused by typing mistakes.

Example:

₹5,000 → ₹50,000

---

## 📊 AI Payment Risk Score
Generates a real-time fraud risk score based on multiple behavioral and contextual factors.

---

## 🔍 Explainable AI
Instead of generic warnings, AI clearly explains why a payment is considered risky.

---

## 👨‍👩‍👧 Family Safety Circle
Trusted family members receive alerts during suspicious or high-risk transactions.

---

## ⏳ Smart Cooling-Off Protection
Introduces a temporary delay before executing risky transactions, allowing users to review or cancel.

---

## 🚨 Emergency Protection Mode
Instantly freezes digital banking services if a scam is suspected.

---

## 🔐 Secure Account Restart
Allows account recovery only after:

- Face Recognition
- Fingerprint Authentication
- Trusted Device Validation
- Multi-Factor Authentication

---

## 🤝 Human-in-the-Loop Learning
Allows customers and SBI officers to provide feedback that continuously improves AI accuracy.

---

## 💳 AI Recovery Assistant
Automatically generates dispute requests, tracks recovery status, and assists users in recovering funds.

---

## 👨‍💼 SBI Officer Dashboard
Provides fraud analysts with:

- AI Risk Score
- Fraud Evidence
- Transaction Timeline
- Recovery Workflow
- Case Management

---

# 🏗 System Architecture

```
                    Customer

                       │

             React Frontend (Vite)

                       │

                  REST APIs

                       │

        Node.js + Express Backend

                       │

        AI Intent Verification Engine

                       │

      Fraud Detection & Risk Scoring

                       │

              PostgreSQL Database

                       │

          Officer Dashboard & Recovery
```

---

# 📁 Project Structure

```
SmartPay-Guardian

├── FRONTEND
│   ├── src
│   ├── public
│   ├── package.json
│   └── README.md
│
├── smartpay-guardian-backend
│   ├── src
│   ├── controllers
│   ├── routes
│   ├── services
│   ├── middleware
│   ├── models
│   ├── database
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

# 🛠 Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Framer Motion
- React Router

### Backend

- Node.js
- Express.js
- JWT Authentication
- REST APIs
- Prisma ORM

### Database

- PostgreSQL

### AI Modules

- Intent Verification
- Explainable AI
- Risk Scoring
- Behavioral Analysis
- Beneficiary Trust Engine
- Scam Detection
- Human Feedback Learning

---

# 📱 Prototype Workflow

```
Login

↓

Dashboard

↓

Send Money

↓

AI Intent Verification

↓

Wrong Beneficiary Detection

↓

Amount Verification

↓

AI Risk Score

↓

Explainable AI Warning

↓

Family Safety Circle

↓

Cooling-Off Timer

↓

Emergency Protection

↓

Secure Restart

↓

Recovery Assistant

↓

Officer Dashboard
```

---

# 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/harshinihasalkar0-web/SmartPay-Guardian.git
```

---

## Frontend

```bash
cd FRONTEND
npm install
npm run dev
```

Runs at:

```
http://localhost:5173
```

---

## Backend

```bash
cd smartpay-guardian-backend
npm install
npm run dev
```

Runs at:

```
http://localhost:5000
```

---

# 🎯 Future Scope

- Voice Scam Detection
- Real-time AI Model Integration
- Multilingual Banking Assistant
- On-device AI Models
- Blockchain Audit Logs
- Cyber Threat Intelligence
- AI Fraud Investigation Assistant
- National Fraud Intelligence Integration

---

# 👩‍💻 Team

**Project Name**

SmartPay Guardian

**Hackathon**

SBI Hackathon 2026

---

# ⭐ Why SmartPay Guardian?

✅ Prevents fraud before money leaves the account

✅ Verifies customer intent, not just identity

✅ Reduces accidental transfers

✅ Protects senior citizens

✅ Assists SBI officers with AI

✅ Improves continuously using Human-in-the-Loop Learning

---

<div align="center">

## 🛡️ SmartPay Guardian

### Prevent • Protect • Recover • Learn

**The Future of Secure Digital Banking**

⭐ If you like this project, consider giving it a star!

</div>
