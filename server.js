//import the express module
const express = require('express');
const app = express();

const studentInfo = [
    { name: "Okon", age: 21, grade: "A" },
    { name: "Ubong", age: 20, grade: "B" },
    { name: "Affiong", age: 22, grade: "C" }
]

app.get("/all-data", (req, res) => {
    res.json(studentInfo[2])
})

//define route handler
app.get('/home', function (req, res) {
    res.send('Hello, World! Welcome to Express.js');
});

app.get('/about', (request, response) => {
    response.send("this is about page")
})


app.get('/contact', (request, response) => {
    response.send("this is contact page")
})

app.listen(3000, function () {
    console.log('server is up and running');
});