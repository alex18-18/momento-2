let productos = [ 
];

let contadorId = 4;

let inputNombre = document.getElementById("input-nombre");
let inputPrecio = document.getElementById("input-precio");
let selectCategoria = document.getElementById("select-categoria");
let btnAgregar = document.getElementById("btn-agregar");
let mensajeFormulario = document.getElementById("mensaje-formulario");

let inputBuscar = document.getElementById("input-buscar");
let btnBuscar = document.getElementById("btn-buscar");
let btnMostrarTodos = document.getElementById("btn-mostrar-todos");

let listaProductos = document.getElementById("lista-productos");

function mostrarProductos(arreglo) {

    listaProductos.innerHTML = "";

    if (arreglo.length === 0) {
        let parrafo = document.createElement("p");
        parrafo.textContent = "No se encontraron productos.";
        listaProductos.appendChild(parrafo);
        return;
    }

    for (let i = 0; i < arreglo.length; i++) {
        let producto = arreglo[i];

        let tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-producto");

        tarjeta.innerHTML = `
            <p><strong>${producto.nombre}</strong></p>
            <p>Precio: $${producto.precio.toLocaleString()}</p>
            <p>Categoria: ${producto.categoria}</p>
        `;

        listaProductos.appendChild(tarjeta);
    }
}

btnAgregar.addEventListener("click", function() {

    let nombre = inputNombre.value.trim();
    let precio = inputPrecio.value.trim();
    let categoria = selectCategoria.value;

    if (nombre === "" || precio === "" || categoria === "") {
        mensajeFormulario.textContent = "por favor completa todos los campos";
        mensajeFormulario.style.color = "red";
        return;
    }

    if (isNaN(precio) || Number(precio) <= 0) {
        mensajeFormulario.textContent = "el precio debe ser un numero mayor a 0";
        mensajeFormulario.style.color = "red";
        return;
    }

    let nuevoProducto = {
        id: contadorId,
        nombre: nombre,
        precio: Number(precio),
        categoria: categoria
    };

    productos.push(nuevoProducto);
    contadorId++;

    mensajeFormulario.textContent = "producto agregado correctamente";
    mensajeFormulario.style.color = "green";

    inputNombre.value = "";
    inputPrecio.value = "";
    selectCategoria.value = "";

    mostrarProductos(productos);
});

btnBuscar.addEventListener("click", function() {

    let textoBusqueda = inputBuscar.value.trim().toLowerCase();

    if (textoBusqueda === "") {
        mensajeFormulario.textContent = "escribe algo para buscar";
        mensajeFormulario.style.color = "red";
        return;
    }

    let resultados = productos.filter(function(p) {
        return p.nombre.toLowerCase().includes(textoBusqueda);
    });

    mensajeFormulario.textContent = "";
    mostrarProductos(resultados);
});

btnMostrarTodos.addEventListener("click", function() {
    inputBuscar.value = "";
    mensajeFormulario.textContent = "";
    mostrarProductos(productos);
});

mostrarProductos(productos);