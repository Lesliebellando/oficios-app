// Validación + ejemplo de uso del formulario
(function () {
  const form = document.getElementById('busquedaOficios');
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Bootstrap validation
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      // mostrar error de radios si no hay ninguno marcado
      const anyChecked = [...document.querySelectorAll('input[name="rango"]')].some(r=>r.checked);
      document.getElementById('rangoError').style.display = anyChecked ? 'none' : 'block';
      return;
    }

    const oficio = document.getElementById('oficio').value;
    const zona = document.getElementById('zona').value;
    const rango = document.querySelector('input[name="rango"]:checked').value;

    // Acá podés disparar tu búsqueda real (fetch/redirect). Por ahora, demo:
    alert(`Buscando:\n• Oficio: ${oficio}\n• Zona: ${zona}\n• Rango: ${rango}`);
  }, false);
})();
