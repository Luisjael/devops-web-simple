const form = document.getElementById('form-tarea');
const input = document.getElementById('input-titulo');
const lista = document.getElementById('lista-tareas');
const statusText = document.getElementById('status-text');
const statusIndicator = document.getElementById('status-indicator');

async function cargarTareas() {
  const res = await fetch('/api/tareas');
  const tareas = await res.json();
  lista.innerHTML = '';
  tareas.forEach(renderTarea);
}

function renderTarea(tarea) {
  const li = document.createElement('li');
  li.className = tarea.completada ? 'completada' : '';
  li.innerHTML = `
    <span class="titulo">${tarea.titulo}</span>
    <span class="acciones">
      ${!tarea.completada ? `<button data-action="completar" data-id="${tarea.id}">✓</button>` : ''}
      <button data-action="eliminar" data-id="${tarea.id}">✕</button>
    </span>
  `;
  lista.appendChild(li);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const titulo = input.value.trim();
  if (!titulo) return;
  await fetch('/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo })
  });
  input.value = '';
  cargarTareas();
});

lista.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === 'completar') {
    await fetch(`/api/tareas/${id}/completar`, { method: 'PUT' });
  } else if (action === 'eliminar') {
    await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
  }
  cargarTareas();
});

async function verificarSalud() {
  try {
    const res = await fetch('/health');
    if (res.ok) {
      statusIndicator.style.color = '#22c55e';
      statusText.textContent = 'Servidor activo';
    } else {
      throw new Error('no ok');
    }
  } catch {
    statusIndicator.style.color = '#ef4444';
    statusText.textContent = 'Servidor no disponible';
  }
}

cargarTareas();
verificarSalud();
setInterval(verificarSalud, 15000);
