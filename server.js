const express = require('express');
const path = require('path');
const app = express();

// ─── EJS SETUP ───────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));  // folder where .ejs files live

// ─── JSON SETUP ──────────────────────────────
app.use(express.json());                          // parses incoming JSON body
app.use(express.urlencoded({ extended: true })); // parses HTML form data too


app.listen(3000);