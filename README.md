# Expense-Tracker-API

## Overview

Expense Tracker API is a RESTful backend application developed using Node.js, Express.js, and MongoDB. The application allows users to manage their daily expenses through API endpoints that support Create, Read, Update, and Delete (CRUD) operations.

This project was developed during my internship as a **Node Microservice Developer** at **Zealous Tech Corp**.

## Features

* Add New Expenses
* View All Expenses
* View Expense by ID
* Update Existing Expenses
* Delete Expenses
* MongoDB Database Integration
* RESTful API Architecture

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* REST API

## Project Structure

ExpenseTrackerAPI/

├── server.js

├── package.json

├── Expense.js

├── .env

└── README.md

## Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/Expense-Tracker-API.git
```

2. Install dependencies

```bash
npm install
```

3. Start MongoDB

```bash
mongod
```

4. Run the application

```bash
node server.js
```

## API Endpoints

### Get All Expenses

GET /expenses

### Get Expense By ID

GET /expenses/:id

### Add Expense

POST /expenses

### Update Expense

PUT /expenses/:id

### Update Specific Field

PATCH /expenses/:id

### Delete Expense

DELETE /expenses/:id

## Sample Request

```json
{
  "title": "Food",
  "amount": 250,
  "category": "Meals"
}
```

## Internship Information

Organization: Zealous Tech Corp

Role: Node Microservice Developer Intern

Project: Expense Tracker API Modules

Internship Duration: January 2025 – February 2025

## Author

S. Logesh

B.E. Cyber Security

Muthayammal Engineering College
