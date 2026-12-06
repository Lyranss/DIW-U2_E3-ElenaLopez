// Tostadero Alcor · lógica mínima de la tienda (agencia anterior)
var carrito = {};

function precioTexto(n) { return n.toFixed(2).replace('.', ',') + ' €'; }

function pintarCarrito() {
  var ul = document.getElementById('lineas-carrito');
  var foco = document.activeElement;
  var idFoco = foco.dataset.id;
  var direccion = foco.dataset.d;
  var total = 0;
  ul.innerHTML = '';
  Object.keys(carrito).forEach(function (id) {
    var l = carrito[id];
    total += l.precio * l.cantidad;
    var li = document.createElement('li');
    li.innerHTML = '<span class="cantidad"><button type="button" aria-label="Disminuir cantidad de ' + l.nombre + '" data-id="' + id + '" data-d="-1">-</button> ' + l.cantidad +
      ' <button type="button" aria-label="Aumentar cantidad de ' + l.nombre + '" data-id="' + id + '" data-d="1">+</button></span> ' + l.nombre + ' · ' + precioTexto(l.precio * l.cantidad);
    ul.appendChild(li);
  });
  document.getElementById('total').textContent = precioTexto(total);
  var botones = ul.querySelectorAll('button');

  botones.forEach(function (b) {
    if (b.dataset.id === idFoco && b.dataset.d === direccion) {
      b.focus();
    }
  });
}

var temporizador;

function avisar(texto) {
  var a = document.getElementById('aviso');

  clearTimeout(temporizador);
  a.textContent = texto;

  temporizador = setTimeout(function () {
    a.textContent = '';
  }, 5000);
}

document.querySelectorAll('.anadir').forEach(function (b) {
  b.addEventListener('click', function () {
    var p = b.closest('.producto');
    var id = p.dataset.id;
    if (!carrito[id]) carrito[id] = { nombre: p.dataset.nombre, precio: parseFloat(p.dataset.precio), cantidad: 0 };
    carrito[id].cantidad++;
    pintarCarrito();
    avisar(carrito[id].nombre + ' añadido al carrito. Total: ' + precioTexto(carrito[id].precio * carrito[id].cantidad));
  });
});

document.getElementById('lineas-carrito').addEventListener('click', function (e) {
  if (e.target.tagName !== 'BUTTON') return;
  var id = e.target.dataset.id;
  carrito[id].cantidad += parseInt(e.target.dataset.d, 10);
  if (carrito[id].cantidad <= 0) delete carrito[id];
  pintarCarrito();
});

document.querySelectorAll('.filtro').forEach(function (f) {
  f.addEventListener('click', function () {
    document.querySelectorAll('.filtro').forEach(function (x) {
      x.classList.remove('activo');
      x.setAttribute('aria-pressed', 'false');
    });

    f.classList.add('activo');
    f.setAttribute('aria-pressed', 'true');

    var t = f.textContent;
    document.querySelectorAll('.producto').forEach(function (p) {
      var txt = p.querySelector('.secundario').textContent;
      var ver = t === 'Todo' ||
        (t === 'Café en grano' && txt.indexOf('Grano') >= 0) ||
        (t === 'Café molido' && txt.indexOf('Molido') >= 0) ||
        (t === 'Accesorios' && txt.indexOf('Accesorio') >= 0);
      p.style.display = ver ? '' : 'none';
    });
  });
});

document.getElementById('confirmar').addEventListener('click', function () {
  var ok = true;
  var email = document.getElementById('email');
  var cp = document.getElementById('cp');
  var privacidad = document.getElementById('privacidad');

  document.getElementById('error-email').textContent = '';
  document.getElementById('error-cp').textContent = '';
  document.getElementById('error-privacidad').textContent = '';

  email.removeAttribute('aria-invalid');
  cp.removeAttribute('aria-invalid');
  privacidad.removeAttribute('aria-invalid');

  if (email.value.indexOf('@') < 0) {
    email.setAttribute('aria-invalid', 'true');
    document.getElementById('error-email').textContent = 'Introduce un correo electrónico válido.';
    ok = false;
  }

  if (!/^\d{5}$/.test(cp.value)) {
    cp.setAttribute('aria-invalid', 'true');
    document.getElementById('error-cp').textContent = 'El código postal debe tener cinco cifras.';
    ok = false;
  }

  if (!privacidad.checked) {
    privacidad.setAttribute('aria-invalid', 'true');
    document.getElementById('error-privacidad').textContent = 'Debes aceptar la política de privacidad.';
    ok = false;
  }

  if (ok) {
  avisar('Pedido confirmado. Gracias.');
} else {
  if (email.getAttribute('aria-invalid') === 'true') {
    email.focus();
  } else if (cp.getAttribute('aria-invalid') === 'true') {
    cp.focus();
  } else {
    privacidad.focus();
  }
}
});
