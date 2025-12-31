const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let idCounter = 1;

// CREATE
app.post('/users', (req, res) => {
    const user = {
        id: idCounter++,
        name: req.body.name,
        email: req.body.email
    };
    users.push(user);
    res.status(201).json(user);
})

// READ
app.get('/users', (req, res) => {
    res.json(users);
});

// UPDATE
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
    }
     
    user.name = req.body.name;
    user.email = req.body.email;
    res.json(user);
});

// DELETE
app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id));
    res.status(204).send();
});

// LIGA SERVIDOR
app.listen(3000, () => {
    console.log('Servidor rodando');
});


