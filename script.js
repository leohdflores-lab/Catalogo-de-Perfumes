const productos = [
    {
        id:"azzaro",
        titulo:"Azzaro",
        imagen:"img/Azzaro.jpg",
        categoria: {
            nombre:"Hombres",
            id:"hombres"
        },
        precio: 5000
    },
    {
        id:"creedav",
        titulo:"Creed Aventus",
        imagen:"img/creed-aventus-creed.jpg",
        categoria: {
            nombre:"Hombres",
            id:"hombres"
        },
        precio: 20000
    },
    {   id:"stronger",
        titulo:"Stronger With You",
        imagen:"img/giorgio-armani-mens-emporio-armani-stronger.jpg",
        categoria: {
            nombre:"hombres",
            id:"hombres"
        },
        precio: 7000
    },
    {   id:"jeanpa",
        titulo:"Jean Paul",
        imagen:"img/jean paul.jpg",
        categoria: {
            nombre:"Hombres",
            id:"hombres"
        },
        precio: 7000
    },
    {   id:"valentino",
        titulo:"Valentino Born In Roma",
        imagen:"img/valentino.jpg",
        categoria: {
            nombre:"Hombres",
            id:"hombres"
        },
        precio: 7800
    },
    {   id:"versace",
        titulo:"Versace Eros",
        imagen:"img/versace-mens-eros.jpg",
        categoria: {
            nombre:"Hombres",
            id:"hombres"
        },
        precio: 4800
    },
        {   id:"carolinahe",
        titulo:"Carolina H. Ladies",
        imagen:"img/carolina-herrera-ladies.jpg",
        categoria: {
            nombre:"Mujer",
            id:"mujer"
        },
        precio: 7500
    },
        {   id:"valentinowo",
        titulo:"Valentino Extradose",
        imagen:"img/valentinowoman.jpg",
        categoria: {
            nombre:"Mujer",
            id:"mujer"
        },
        precio: 9000
    },
        {   id:"saintla",
        titulo:"Saint Laurent Libre",
        imagen:"img/yves-saint-laurent-.jpg",
        categoria: {
            nombre:"Mujer",
            id:"mujer"
        },
        precio: 8500
    },
        {   id:"casiovi",
        titulo:"Casio Vintage",
        imagen:"img/casio-vintage-quartz.png",
        categoria: {
            nombre:"Accesorios",
            id:"accesorios"
        },
        precio: 3500
    },
    {   id:"casiogsho",
        titulo:"Casio Gshock",
        imagen:"img/casio-gshock.png",
        categoria: {
            nombre:"Accesorios",
            id:"accesorios"
        },
        precio: 12000
    },
    
    {   id:"casiobla",
        titulo:"Casio Gshock Black",
        imagen:"img/casio-g-shock-black.png",
        categoria: {
            nombre:"accesorios",
            id:"accesorios"
        },
        precio: 5000
    },
    {   id:"casioworl",
        titulo:"Casio Alarm World Time",
        imagen:"img/casio-alarm-world-time.png",
        categoria: {
            nombre:"Accesorios",
            id:"accesorios"
        },
        precio: 6000
    },
];

const contenedorProductos = document.querySelector("#contenedor-productos");
const bottonesCategorias = document.querySelectorAll(".botton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let bottonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar  </button>
            </div>
        `;

        contenedorProductos.append(div);
    });

    actualizarBottonesAgregar();

}

cargarProductos(productos);

bottonesCategorias.forEach(botton => {
    botton.addEventListener("click", (e) => {

        bottonesCategorias.forEach(botton => botton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {
            const productoCatigoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCatigoria.categoria.nombre;
            
            const productosBotton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBotton);

        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }
        
    })
});

function actualizarBottonesAgregar() {
    bottonesAgregar = document.querySelectorAll(".producto-agregar");

    bottonesAgregar.forEach(botton => {
        botton.addEventListener("click", agregarAlcarrito);
    });
}

let productosEnCarrito;



const productosEnCarritoLS = (localStorage.getItem("productos-en-carrito"));

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}




function agregarAlcarrito(e) {

    const idBotton = e.currentTarget.id;
    const productosAgregado = productos.find(producto => producto.id ===idBotton);
    
    if(productosEnCarrito.some(productos => productos.id === idBotton)) {
        const index = productosEnCarrito.findIndex(productos => productos.id === idBotton);
        productosEnCarrito[index].cantidad++;
    } else {
        productosAgregado.cantidad = 1;
        productosEnCarrito.push(productosAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, productos) => acc + productos.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
