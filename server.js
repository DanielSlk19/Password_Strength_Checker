const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const commonPasswords = fs
  .readFileSync("common_passwords.csv", "utf-8")
  .split("\n")
  .map(p => p.trim());

app.post("/check-password", (req, res) => {
  const { password } = req.body;
  let score = 0;
  let feedback = [];

  const upper = /[A-Z]/.test(password);
  const lower = /[a-z]/.test(password);
  const digit = /[0-9]/.test(password);
  const special = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const types = [upper, lower, digit, special].filter(Boolean).length;
  const length = password.length;

  if (commonPasswords.includes(password)) {
    return res.json({
      score: 0,
      strength: "Very Weak",
      feedback: ["Password is too common"]
    });
  }

  if (length > 6) score++;
  if (length > 10) score++;
  if (types > 1) score++;
  if (types > 2) score++;
  if (types > 3) score++;

  if (length <= 6) feedback.push("Make your password longer than 6 characters");
  if (!upper) feedback.push("Add uppercase letters");
  if (!lower) feedback.push("Add lowercase letters");
  if (!digit) feedback.push("Add numbers");
  if (!special) feedback.push("Add special characters");

  let strength = "Weak";
  if (score === 3) strength = "Okay";
  if (score > 3) strength = "Strong";

  res.json({ score, strength, feedback });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
