
const api = '/api/users';

async function fetchUsers(){
  const res = await fetch(api);
  return await res.json();
}

async function load(){
  const users = await fetchUsers();
  const tbody = document.querySelector('#users-table tbody');
  tbody.innerHTML = '';
  if(users.length === 0){
    document.getElementById('empty').style.display = 'block';
    document.getElementById('users-table').style.display = 'none';
    return;
  }
  document.getElementById('empty').style.display = 'none';
  document.getElementById('users-table').style.display = 'table';
  users.forEach(u=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${u.id}</td><td>${escapeHtml(u.name)}</td><td>${escapeHtml(u.email)}</td>
      <td class="actions">
        <button onclick="onEdit(${u.id}, '${escapeJs(u.name)}', '${escapeJs(u.email)}')">Editar</button>
        <button onclick="onDelete(${u.id})" class="secondary">Eliminar</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function escapeHtml(s){
  if(!s) return '';
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function escapeJs(s){
  if(!s) return '';
  return s.replaceAll("'", "\'").replaceAll('"','\"');
}

document.getElementById('user-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const id = document.getElementById('user-id').value;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if(!name || !email) return alert('Completa nombre y email');
  if(id){
    // update
    await fetch(api + '/' + id, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({name, email})
    });
    document.getElementById('form-title').innerText = 'Crear usuario';
    document.getElementById('cancel-btn').style.display='none';
    document.getElementById('save-btn').innerText='Guardar';
    document.getElementById('user-id').value = '';
  } else {
    // create
    await fetch(api, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({name, email})
    });
  }
  document.getElementById('name').value='';
  document.getElementById('email').value='';
  load();
});

window.onEdit = (id, name, email) => {
  document.getElementById('user-id').value = id;
  document.getElementById('name').value = name;
  document.getElementById('email').value = email;
  document.getElementById('form-title').innerText = 'Editar usuario';
  document.getElementById('save-btn').innerText = 'Actualizar';
  document.getElementById('cancel-btn').style.display='inline-block';
};

document.getElementById('cancel-btn').addEventListener('click', ()=>{
  document.getElementById('user-id').value = '';
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('form-title').innerText = 'Crear usuario';
  document.getElementById('save-btn').innerText = 'Guardar';
  document.getElementById('cancel-btn').style.display='none';
});

window.onDelete = async (id) => {
  if(!confirm('Eliminar usuario #' + id + '?')) return;
  await fetch(api + '/' + id, { method: 'DELETE' });
  load();
};

load();
