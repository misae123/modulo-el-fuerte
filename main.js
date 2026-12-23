// ===== JavaScript básico del sitio =====

// 1. Modo oscuro / claro: cambia el atributo data-bs-theme de <html>
const botonTema = document.getElementById('botonTema');
const temaGuardado = localStorage.getItem('tema') || 'light';
document.documentElement.setAttribute('data-bs-theme', temaGuardado);
if (botonTema) {
  botonTema.textContent = temaGuardado === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
  botonTema.addEventListener('click', function () {
    const actual = document.documentElement.getAttribute('data-bs-theme');
    const nuevo = actual === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', nuevo);
    localStorage.setItem('tema', nuevo);   // recordamos la elección
    botonTema.textContent = nuevo === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
  });
}

// 2. Formulario de contacto: validación y mensaje de éxito
const formulario = document.getElementById('formContacto');
if (formulario) {
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();               // evitamos que recargue la página
    if (!formulario.checkValidity()) {
      formulario.classList.add('was-validated');   // Bootstrap muestra los errores
      return;
    }
    document.getElementById('mensajeExito').classList.remove('d-none');
    formulario.reset();
    formulario.classList.remove('was-validated');
  });
}

// 3. Año automático en el pie de página
const anio = document.getElementById('anio');
if (anio) { anio.textContent = new Date().getFullYear(); }
