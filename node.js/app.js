const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static('public'));

// ✅ Needed to read form input values from req.body
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index");
});

app.post("/form", (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    console.log("Email:", email);
    console.log("Password:", password);

    res.send("Form submitted");
});

app.get("/contacts", (req, res) => {
    res.render("contacts");
});

app.get("/about", (req, res) => {
    res.render("about");
});



var mysql      = require('mysql');
var connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'me',
  password : 'secret',
  database : 'my_db'
});
 
connection.connect();
 
connection.query('SELECT 1 + 1 AS solution', function (error, results, fields) {
  if (error) throw error;
  console.log('The solution is: ', results[0].solution);
});
 
connection.end();



app.listen(3000, () => {
    console.log("Server running on port 3000");
});


