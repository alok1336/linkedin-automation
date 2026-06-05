# LinkedIn Outreach Automation

## Overview

This project automates the process of:

1. Reading LinkedIn profile URLs from Google Sheets
2. Opening LinkedIn profiles using Playwright
3. Extracting profile information

   * Name
   * Headline
   * Location
4. Generating personalized outreach notes using OpenRouter AI
5. Updating Google Sheets with the extracted information and generated notes

The project is built using TypeScript and works on:

* Windows
* Linux
* macOS

---

# Features

## Google Sheets Integration

Reads LinkedIn profile URLs from Google Sheets and writes:

* Name
* Headline
* Location
* Processing Status
* AI Generated Note

---

## LinkedIn Profile Scraping

Extracts:

* Full Name
* Professional Headline
* Location

Example:

Name:
Satya Nadella

Headline:
Chairman and CEO at Microsoft

Location:
Redmond, Washington, United States

---

## AI Note Generation

Uses OpenRouter AI to generate personalized connection notes.

Example:

Hi Satya,

I came across your work at Microsoft and would love to connect and learn from your leadership journey.

---

## Logging

The application logs:

* Start time
* Processed profiles
* Errors
* Completion status

---

# Tech Stack

Backend:

* Node.js
* TypeScript

Browser Automation:

* Playwright

AI:

* OpenRouter API

Storage:

* Google Sheets API

Logging:

* Winston

Validation:

* Zod

---

# Project Structure

linkedin-automation/

src/

config/

* env.ts

services/

* sheets.service.ts
* linkedin.service.ts
* openrouter.service.ts

workflows/

* outreach.workflow.ts

types/

* profile.ts
* sheet.types.ts

utils/

* logger.ts

credentials/

* google-service-account.json

playwright/

* user-data/

.env

README.md

---

# Prerequisites

Install the following before running:

1. Node.js 20+
2. Google Chrome
3. Google Account
4. LinkedIn Account
5. OpenRouter Account

---

# Installation

Clone repository:

git clone <repository-url>

Move into project:

cd linkedin-automation

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install

---

# Google Cloud Setup

## Step 1

Create a Google Cloud Project

## Step 2

Enable:

Google Sheets API

## Step 3

Create Service Account

Download JSON key file.

Place it here:

credentials/google-service-account.json

## Step 4

Share your Google Sheet with:

[automation@your-project.iam.gserviceaccount.com](mailto:automation@your-project.iam.gserviceaccount.com)

Permission:

Editor

---

# Google Sheet Format

Sheet Name:

Sheet1

Headers:

linkedin_url | name | headline | location | status | note

Example:

https://www.linkedin.com/in/satyanadella

https://www.linkedin.com/in/sundarpichai

Only LinkedIn URLs are required initially.

---

# OpenRouter Setup

Create API key from:

https://openrouter.ai

Add key inside .env

---

# Environment Variables

Create .env file in project root.

Example:

OPENROUTER_API_KEY=your_api_key

GOOGLE_SHEET_ID=your_google_sheet_id

GOOGLE_SERVICE_ACCOUNT_PATH=credentials/google-service-account.json

HEADLESS=false

MAX_PROFILES_PER_RUN=25

MIN_DELAY=120

MAX_DELAY=300

---

# First Run

Run:

npm run dev

On first execution:

1. Browser opens
2. Login to LinkedIn manually
3. Session gets stored locally
4. Close browser

Future runs reuse the saved session automatically.

---

# Running the Project

Development Mode:

npm run dev

Production Build:

npm run build

Run Production Build:

npm start

---

# Workflow

Google Sheet
↓
Read LinkedIn URL
↓
Open LinkedIn Profile
↓
Extract Name
↓
Extract Headline
↓
Extract Location
↓
Generate AI Note
↓
Update Google Sheet

---

# Example Output

Input:

https://www.linkedin.com/in/satyanadella

Output:

Name:
Satya Nadella

Headline:
Chairman and CEO at Microsoft

Location:
Redmond, Washington, United States

Generated Note:

Hi Satya,

I came across your leadership work at Microsoft and would love to connect and learn from your experience.

---

# Status Values

pending

processed

failed

---

# Debugging

If scraping fails:

Check screenshots generated in project root:

debug-xxxxx.png

Check logs in terminal.

Verify:

* LinkedIn session is active
* Google Sheet permissions are correct
* OpenRouter API key is valid

---

# Security Notes

Never commit:

.env

credentials/google-service-account.json

Add both files to .gitignore.

Example:

.env

credentials/

playwright/user-data/

---

# Current Implementation Status

Completed:

✔ Google Sheets Integration

✔ LinkedIn Profile Scraping

✔ OpenRouter AI Note Generation

✔ Workflow Orchestration

✔ Cross Platform Support

✔ Logging

✔ Session Persistence

Future Enhancements:

* Advanced State Tracking
* Scheduled Follow-ups
* Dashboard
* Analytics

---

# Author

Alok Mishra

Built using:

TypeScript + Playwright + Google Sheets API + OpenRouter
