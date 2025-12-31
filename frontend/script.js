const API_URL = 'http://localhost:3000/users';
const form = document.getElementById('userForm');
const list = document.getElementById('userList');

let userEditId = null;

// Criar um cadastro
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (userEditId) {
        // Editar
        await fetch(`${API_URL}/${userEditId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });
        userEditId = null;
        document.getElementById('submit').innerHTML = 'Salvar';
    } else {
        // Criar    
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });
    }
    form.reset();
    loadUsers();
});

// Carregar lista de cadastrado
async function loadUsers() {
    const res = await fetch(API_URL);
    const users = await res.json();

    list.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        const botoes =document.createElement('div');
        li.innerHTML = `${user.name} (${user.email})`;
        botoes.innerHTML = `
                <button onclick="editarUser(${user.id}, '${user.name}', '${user.email}')">Editar</button>
                <button onclick="deleteUser(${user.id})">Excluir</button>
            `;
        list.appendChild(li);
        li.appendChild(botoes);
    });
}

// Editar um cadastro
async function editarUser(id, name, email) {
    userEditId = id;
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
    document.getElementById('submit').innerHTML = 'Salvar alteração';

    loadUsers();
}

// Deletar um cadastro
async function deleteUser(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadUsers();
}

loadUsers();