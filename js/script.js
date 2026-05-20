// ================= EMAILJS =================

// Reemplaza por tu Public Key
emailjs.init({
    publicKey:"uKixGBCQ8RYz2cvH8"
});

// ================= MODAL =================
// Obtener elementos HTML
const formulario =
document.getElementById("formulario");

const modal =
document.getElementById("modal");

const cerrarModal =
document.getElementById("cerrar-modal");

// Evento enviar formulario
formulario.addEventListener(
"submit",
function(e){

e.preventDefault();

// Obtener datos formulario
let nombre=
document.getElementById("nombre").value;

let correo=
document.getElementById("correo").value;

let tipo=
document.getElementById("tipo").value;

let prioridad=
document.querySelector(
'input[name="prioridad"]:checked'
).value;

let mensaje=
document.getElementById("mensaje").value;


// Enviar correo
emailjs.send(

 "service_umk5arv",
 "template_sn140cr",

 {
    nombre:nombre,
    correo:correo,
    tipo:tipo,
    prioridad:prioridad,
    mensaje:mensaje
 }

)

.then(function(){

// Mostrar modal
modal.style.display="flex";

// Limpiar formulario
formulario.reset();

})

.catch(function(error){

    console.log("ERROR EMAILJS:",error);

    alert("Error al enviar correo: "+ error.text);

});

});

// Cerrar modal
cerrarModal.addEventListener("click", function(){

    modal.style.display = "none";

});

// ================= DARK MODE =================

const toggle =
document.getElementById("theme-toggle");

// Verificar tema guardado
if(localStorage.getItem("tema") === "dark"){

    document.body.classList.add("dark");

}

// Cambiar tema
toggle.addEventListener("click", ()=>{

    document.body.classList.toggle("dark");

    // Guardar tema
    if(document.body.classList.contains("dark")){

        localStorage.setItem("tema", "dark");

    }else{

        localStorage.setItem("tema", "light");

    }

});
// ================= WHATSAPP PRODUCTOS =================

// Obtener botones comprar
const botonesComprar =
document.querySelectorAll(".comprar");

// Recorrer botones
botonesComprar.forEach(boton=>{

    boton.addEventListener("click", ()=>{

        // Obtener producto
        let producto =
        boton.dataset.producto;

        // Número WhatsApp
        let telefono =
        "595981000000";

        // Mensaje
        let mensaje =
        `Hola, me interesa comprar: ${producto}`;

        // Abrir WhatsApp
        let url=
        `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

        window.open(url,"_blank");

    });

});
// ================= CARRUSEL =================

const slides=
document.querySelectorAll(".slide");

let index=0;

function cambiarSlide(){

    slides[index].classList.remove("active");

    index++;

    if(index>=slides.length){

        index=0;

    }

    slides[index].classList.add("active");

}

// Cambia cada 4 segundos
setInterval(cambiarSlide,4000);
// ================= BUSCADOR PRODUCTOS =================

const buscar=
document.getElementById("buscar");

const productos=
document.querySelectorAll(".producto");

buscar.addEventListener("keyup",()=>{

let texto=
buscar.value.toLowerCase();

productos.forEach(producto=>{

let nombre=
producto.querySelector("h3")
.textContent
.toLowerCase();

if(nombre.includes(texto)){

    producto.style.display="block";

}else{

    producto.style.display="none";

}

});

});