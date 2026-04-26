//Import
const express = require('express');


//Initialize
const app = express();

const port = 8080;
app.get("/" , (request, response) => {
  response.send("Server is up and running")
})


// Simulated in-memoery database
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email:  'bob@example.com'},
];

//Determines the reponse from you get from postman
//GET all users
app.get('/users', (req, res) => {
    res.status(200).json(users);
});


//GET a single user by ID
app.get('/users/:id', (req, res) => {
    //Grabs the value typed at the end of th URL
    const id = parseInt(req.params.id);
    const user = users.find(el => el.id === id);

//changes he colour/number of the status light in postman
    if (!user) {
        return res.status(404).json({ error: 'user not found' });
    }
    res.status(200).json(user);
});

app.listen(port, () => {
    //Concat string
    // console.log("Server is listening on port " + port)

    //Template literals(backticks)
    console.log(`Server is listening on port:  ${ port }`)
})

