const API = {
    get: 'php/get_users.php',
    create: 'php/create_user.php',
    update: 'php/update_user.php',
    delete: 'php/delete_user.php'
};

let currentEditId = null;

// Cargar usuarios al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
    // Configurar eventos
    document.getElementById('userForm').addEventListener('submit', handleSubmit);
    document.getElementById('cancelBtn').addEventListener('click', cancelEdit);
});

// Función para mostrar mensajes
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Cargar todos los usuarios
async function loadUsers() {
    try {
        const response = await fetch(API.get);
        const result = await response.json();
        if (result.success) {
            renderUsersTable(result.data);
        } else {
            showMessage(result.error || 'Error al cargar usuarios', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión al servidor', 'error');
    }
}

// Renderizar tabla de usuarios
function renderUsersTable(users) {
    const tbody = document.getElementById('usersTableBody');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">No hay usuarios registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${escapeHtml(user.nick)}</td>
            <td>${getTypeText(user.type)}</td>
            <td>
                <button class="btn-edit" onclick="editUser(${user.id}, '${escapeHtml(user.nick)}', ${user.type})">Editar</button>
                <button class="btn-delete" onclick="deleteUser(${user.id})">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

// Obtener texto del tipo
function getTypeText(type) {
    const types = {
        1: 'Administrador',
        2: 'Moderador',
        3: 'Usuario'
    };
    return types[type] || 'Desconocido';
}

// Escapar HTML para prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Manejar envío del formulario
async function handleSubmit(e) {
    e.preventDefault();
    
    const nick = document.getElementById('nick').value.trim();
    const type = document.getElementById('type').value;
    const userId = document.getElementById('userId').value;

    if (!nick || !type) {
        showMessage('Por favor complete todos los campos', 'error');
        return;
    }
    
    const userData = {
        nick: nick,
        type: parseInt(type)
    };
    
    let url = API.create;
    let method = 'POST';
    let successMessage = 'Usuario creado exitosamente';
    
    if (userId) {
        userData.id = parseInt(userId);
        url = API.update;
        method = 'PUT';
        successMessage = 'Usuario actualizado exitosamente';
    }
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(successMessage);
            resetForm();
            loadUsers();
        } else {
            showMessage(result.error || 'Error al procesar la solicitud', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión al servidor', 'error');
    }
}

// Editar usuario
window.editUser = function(id, nick, type) {
    currentEditId = id;
    document.getElementById('userId').value = id;
    document.getElementById('nick').value = nick;
    document.getElementById('type').value = type;
    document.getElementById('formTitle').textContent = 'Editar Usuario';
    document.getElementById('submitBtn').textContent = 'Actualizar Usuario';
    document.getElementById('cancelBtn').style.display = 'inline-block';
};

// Eliminar usuario
window.deleteUser = async function(id) {
    if (!confirm('¿Está seguro de que desea eliminar este usuario?')) {
        return;
    }
    
    try {
        const response = await fetch(API.delete, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: id })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('Usuario eliminado exitosamente');
            loadUsers();
            
            // Si estamos editando el usuario eliminado, resetear el formulario
            if (currentEditId === id) {
                resetForm();
            }
        } else {
            showMessage(result.error || 'Error al eliminar usuario', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión al servidor', 'error');
    }
};

// Cancelar edición
function cancelEdit() {
    resetForm();
}

// Resetear formulario
function resetForm() {
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    currentEditId = null;
    document.getElementById('formTitle').textContent = 'Crear Nuevo Usuario';
    document.getElementById('submitBtn').textContent = 'Crear Usuario';
    document.getElementById('cancelBtn').style.display = 'inline-block';
}

// Función para inicializar la tabla periódicamente (opcional)
setInterval(() => {
    if (!currentEditId) { // Solo recargar si no estamos editando
        loadUsers();
    }
}, 30000); // Recargar cada 30 segundos
