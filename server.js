const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ExpenseTracker")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Expense Model
const Expense = mongoose.model(
    "Expense",
    new mongoose.Schema({
        title: String,
        amount: Number,
        category: String
    })
);

// GET - View All Expenses
app.get("/expenses", async (req, res) => {
    const expenses = await Expense.find();
    res.json(expenses);
});

// GET - View Single Expense
app.get("/expenses/:id", async (req, res) => {
    const expense = await Expense.findById(req.params.id);
    res.json(expense);
});

// POST - Add Expense
app.post("/expenses", async (req, res) => {
    const expense = await Expense.create(req.body);
    res.json(expense);
});

// PUT - Update Expense
app.put("/expenses/:id", async (req, res) => {
    const expense = await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(expense);
});

// PATCH - Update Specific Field
app.patch("/expenses/:id", async (req, res) => {
    const expense = await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(expense);
});

// DELETE - Delete Expense
app.delete("/expenses/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);

    res.json({
        message: "Expense Deleted"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});