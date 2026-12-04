// Estado de la SPA: lista de tareas en memoria y filtro activo
let tareas = [];
let filtroActivo = 'todas';
let siguienteId = 1;

const form = document.getElementById('form-tarea');
const input = document.getElementById('input-tarea');
const lista = document.getElementById('lista-tareas');
const contador = document.getElementById('contador');
const mensajeError = document.getElementById('mensaje-error');

// Regla de negocio: el contador muestra SOLO las tareas pendientes (no completadas)
function contarPendientes() {
  return tareas.filter(t => !t.completada).length;
}

function textoContador(n) {
  return n === 1 ? '1 tarea pendiente' : `${n} tareas pendientes`;
}

function tareasVisibles() {
  if (filtroActivo === 'pendientes') return tareas.filter(t => !t.completada);
  if (filtroActivo === 'completadas') return tareas.filter(t => t.completada);
  return tareas;
}

function render() {
  lista.innerHTML = '';
  tareasVisibles().forEach(tarea => {
    const li = document.createElement('li');
    li.dataset.testid = 'tarea';
    if (tarea.completada) li.classList.add('completada');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = tarea.completada;
    check.setAttribute('aria-label', `Completar ${tarea.texto}`);
    check.addEventListener('change', () => { tarea.completada = check.checked; render(); });

    const span = document.createElement('span');
    span.textContent = tarea.texto;

    const eliminar = document.createElement('button');
    eliminar.className = 'eliminar';
    eliminar.textContent = '✕';
    eliminar.setAttribute('aria-label', `Eliminar ${tarea.texto}`);
    eliminar.addEventListener('click', () => { tareas = tareas.filter(t => t.id !== tarea.id); render(); });

    li.append(check, span, eliminar);
    lista.appendChild(li);
  });
  contador.textContent = textoContador(contarPendientes());
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const texto = input.value.trim();
  // Validación: no se permiten tareas vacías
  if (!texto) {
    mensajeError.textContent = 'La tarea no puede estar vacía';
    mensajeError.hidden = false;
    return;
  }
  mensajeError.hidden = true;
  tareas.push({ id: siguienteId++, texto, completada: false });
  input.value = '';
  render();
});

document.querySelectorAll('[data-filtro]').forEach(boton => {
  boton.addEventListener('click', () => {
    filtroActivo = boton.dataset.filtro;
    document.querySelectorAll('[data-filtro]').forEach(b => b.classList.toggle('activo', b === boton));
    render();
  });
});

render();
