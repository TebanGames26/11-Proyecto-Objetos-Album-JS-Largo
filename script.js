// Se crea el objeto para álbum:
let album = {
    banda: "Mägo de Oz",
    nombre: "Finisterra",
    aniopub: 2000,
    genero: "Folk Metal",
    cd1: ["Prólogo","Satania","La Cruz de Santiago","La Danza del Fuego","Hasta Que El Cuerpo Aguante",
        "El Señor de Los Gramillos","Polla Dura No Cree En Dios","Maite Zaitut","Duerme...","Es Hora de Marchar"],
    cd2: ["Fiesta Pagana","El Que Quiera Entender Que Entienda","Los Renglones Torcidos de Dios","Kelpie","Tres Tristes Tigres",
        "A Costa da Morte","La Santa Compaña","Conxuro","Astaroth","Finisterra"],

    // Insertamos carátula del álbum:
    caratula: "Mago_Finisterra.png",
    imagen_cd1: "imagen_cd1.jpg",
    imagen_cd2: "imagen_cd2.jpg"
}

// Llamamos objetos y atributos:
document.getElementById("banda").textContent = album.banda;
document.getElementById("nombre").textContent = album.nombre;
document.getElementById("aniopub").textContent = album.aniopub;
document.getElementById("genero").textContent = album.genero;
document.getElementById("caratula").src = album.caratula;
document.getElementById("imagen_cd1.jpg").src = album.imagen_cd1;
document.getElementById("imagen_cd2.jpg").src = album.imagen_cd2;

// Se definen colores de página:
let colores = ["#ffffff","#ff0000","#ffd700","#ff8c00","#00a500",
    "#00a3ff","#7b00ff","#b30000","#000000","#b8860b"];
let indexColor = 0;

// Mostramos función para CD1:
function mostrarCD1() {
    const lista = document.getElementById("listaCD1");
    const thumb = document.getElementById("imagen_cd1.jpg");

    if (lista.classList.contains("oculto")) {
        // si está oculto, lo mostramos (solo poblamos si está vacío):
        if (lista.children.length === 0) {
            album.cd1.forEach(cancion => {
                const li = document.createElement("li");
                li.textContent = cancion;
                lista.appendChild(li);
            });
        }
        lista.classList.remove("oculto");
        thumb.classList.remove("oculto");
    } else {
        // si está visible, lo ocultamos (sin borrar los elementos):
        lista.classList.add("oculto");
        thumb.classList.add("oculto");
    }
}

// Mostramos función para CD2:
function mostrarCD2() {
    const lista = document.getElementById("listaCD2");
    const thumb = document.getElementById("imagen_cd2.jpg");

    if (lista.classList.contains("oculto")) {
        if (lista.children.length === 0) {
            album.cd2.forEach(cancion => {
                const li = document.createElement("li");
                li.textContent = cancion;
                lista.appendChild(li);
            });
        }
        lista.classList.remove("oculto");
        thumb.classList.remove("oculto");
    } else {
        lista.classList.add("oculto");
        thumb.classList.add("oculto");
    }
}

// Función para cambiar color de títulos:
function cambiarColorTitulos() {
    const color = colores[indexColor];
    const titulos = document.querySelectorAll("h1, h2, h3");
    titulos.forEach(el => el.style.color = color);
    indexColor = (indexColor + 1) % colores.length;
}
