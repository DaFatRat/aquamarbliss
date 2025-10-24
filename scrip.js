const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');

const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
let carritoArticulo = [];
//esto es para que se abra la ventana modal
const modalOverlay = document.getElementById('modal-overlay');
//esto es para que se cierre la ventana modal
const modalCloseBtn = document.getElementById ('modal-content');

cargarEventListeners();

function cargarEventListeners() {
    elementos1.addEventListener("click", comprarElemento);
    carrito.addEventListener("click", eliminarElemento);
    vaciarCarritoBtn.addEventListener("click", vaciarCarrito);

    //agregar el funcionamiento de la informacion de los productos
    document.body.addEventListener('click',mostrarInfo);
    //en pocas palabras al hacer click se va a abrir una ventana con informacion del
    //producto seleccionado

    //ahora vamos a agragar X para cerrar la ventana
    modalCloseBtn.addEventListener('click ', cerrarModal);
    modalOverlay.addEventListener('click', (e) => {
//Si el usuario hace click fuera del modal, se cierra
if (e. target === modalCloseBtn) {
cerrarModal();
}

});
//local storage
//esto guarda la informacion del carrito en el local storage
document.addEventListener('DOMContentLoaded', () => {
    carritoArticulo = JSON.parse(localStorage.getItem('carrito')) || [];
    dibujarcarrito();
});

}

function comprarElemento(e) {
    e.preventDefault();
    if (e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento);
   }  
}    
function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    }
    const existe = carritoArticulo.some(elemento => elemento.id === infoElemento.id);
    if (existe){
    carritoArticulo = carritoArticulo.map (elemento => {
    if (elemento.id === infoElemento.id) {
        elemento.cantidad++;
        return elemento;
    } else {
      return elemento;   
    }
    });
    }else{
    carritoArticulo.push(infoElemento);
    }
    dibujarCarrito();
}


function insertCarrito(elemento) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100>
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar-elemento" data-id="${elemento.id}">X</a>
        </td>
    `;
    lista.appendChild(row);
}

function eliminarElemento(e) {  
    e.preventDefault();
    let elemento,
        elementoId;
    if (e.target.classList.contains('borrar-elemento')) {
        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');

        carritoArticulo = carritoArticulo.filter(elemento =>elemento.id !== elementoId);
        dibujarCarrito();
    }
}
function vaciarCarrito() {
    limpiarCarrito();
    carrito = [];
    }
    return false;
function limpiarCarrito() {
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    return false;
}
function dibujarCarrito() {
    limpiarCarrito();

    carritoArticulo.forEach(elemento => {
        const { imagen,titulo, precio, cantidad, id} = elemento;
        const row = document.createElement('tr');
        row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100>
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar-elemento" data-id="${elemento.id}">X</a>
        </td>
    `;
        cargarEventListeners.appendChild(row);
    });
    guardarEnStorage();
}
function guardarEnStorage(){
    localStorage.setItem('carrito', JSON.stringify(carritoArticulo));
}
