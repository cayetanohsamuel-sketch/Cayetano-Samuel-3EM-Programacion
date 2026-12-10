const pokemones = [
    {
        numero: "#001",
        nombre: "Bulbasaur",
        tipos: ["Planta", "Veneno"],
        altura: "0.7 m",
        peso: "6.9 kg",
        colorFondo: "#d8f3dc",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
        descripcion: "A este Pokémon le nace una semilla en el lomo desde que nace. Con el tiempo, la semilla crece y absorbe nutrientes."
    },
    {
        numero: "#002",
        nombre: "Ivysaur",
        tipos: ["Planta", "Veneno"],
        altura: "1.0 m",
        peso: "13.0 kg",
        colorFondo: "#d8f3dc",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png",
        descripcion: "Cuando el bulbo de su lomo crece, parece perder la capacidad de ponerse de pie sobre sus patas traseras."
    },
    {
        numero: "#003",
        nombre: "Venusaur",
        tipos: ["Planta", "Veneno"],
        altura: "2.0 m",
        peso: "100.0 kg",
        colorFondo: "#d8f3dc",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
        descripcion: "La planta florece cuando absorbe energía solar. Permanece en movimiento para buscar siempre la luz del sol."
    },
    {
        numero: "#004",
        nombre: "Charmander",
        tipos: ["Fuego"],
        altura: "0.6 m",
        peso: "8.5 kg",
        colorFondo: "#ffd6ba",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
        descripcion: "Prefiere los sitios calientes. Dicen que cuando llueve le sale vapor de la punta de la cola."
    },
    {
        numero: "#005",
        nombre: "Charmeleon",
        tipos: ["Fuego"],
        altura: "1.1 m",
        peso: "19.0 kg",
        colorFondo: "#ffd6ba",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png",
        descripcion: "Este Pokémon de naturaleza bárbara en combate es capaz de arrasar con sus afiladas garras y su cola de fuego."
    },
    {
        numero: "#006",
        nombre: "Charizard",
        tipos: ["Fuego", "Volador"],
        altura: "1.7 m",
        peso: "90.5 kg",
        colorFondo: "#ffd6ba",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        descripcion: "Escupe un fuego tan caliente que funde las rocas. Causa incendios forestales sin querer."
    },
    {
        numero: "#007",
        nombre: "Squirtle",
        tipos: ["Agua"],
        altura: "0.5 m",
        peso: "9.0 kg",
        colorFondo: "#caf0f8",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
        descripcion: "Cuando retrae su largo cuello en el caparazón, dispara agua a una presión increíble."
    },
    {
        numero: "#008",
        nombre: "Wartortle",
        tipos: ["Agua"],
        altura: "1.0 m",
        peso: "22.5 kg",
        colorFondo: "#caf0f8",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png",
        descripcion: "Se lo considera un símbolo de longevidad. Los ejemplares más ancianos tienen musgo sobre el caparazón."
    },
    {
        numero: "#009",
        nombre: "Blastoise",
        tipos: ["Agua"],
        altura: "1.6 m",
        peso: "85.5 kg",
        colorFondo: "#caf0f8",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
        descripcion: "Para acabar con su enemigo, lo aplasta con el peso de su cuerpo. En momentos de apuro, se esconde en el caparazón."
    },
    {
        numero: "#010",
        nombre: "Caterpie",
        tipos: ["Bicho"],
        altura: "0.3 m",
        peso: "2.9 kg",
        colorFondo: "#e9edc9",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png",
        descripcion: "Para protegerse, despide un hedor horrible por las antenas con el que repele a sus enemigos."
    }
];

let indiceActual = 0;

const pantallaFondo = document.getElementById("pantalla-fondo");
const pokeNumero = document.getElementById("poke-numero");
const pokeImagen = document.getElementById("poke-imagen");
const pokeNombre = document.getElementById("poke-nombre");
const pokeTipos = document.getElementById("poke-tipos");
const pokeDescripcion = document.getElementById("poke-descripcion");
const pokeAltura = document.getElementById("poke-altura");
const pokePeso = document.getElementById("poke-peso");
const tecladoBotones = document.getElementById("teclado-botones");

// Crear los 10 botones azules del teclado
pokemones.forEach((poke, index) => {
    const btn = document.createElement("button");
    btn.classList.add("btn-poke");
    btn.textContent = poke.numero.replace("#", "");
    btn.title = poke.nombre;
    btn.addEventListener("click", () => cargarPokemon(index));
    tecladoBotones.appendChild(btn);
});

function cargarPokemon(indice) {
    indiceActual = indice;
    const poke = pokemones[indice];

    pokeNumero.textContent = poke.numero;
    pokeImagen.src = poke.imagen;
    pokeImagen.alt = poke.nombre;
    pokeNombre.textContent = poke.nombre;
    pokeDescripcion.textContent = poke.descripcion;
    pokeAltura.textContent = `Alt: ${poke.altura}`;
    pokePeso.textContent = `Peso: ${poke.peso}`;
    pantallaFondo.style.background = `radial-gradient(circle, #ffffff 30%, ${poke.colorFondo} 100%)`;

    pokeTipos.innerHTML = poke.tipos
        .map(tipo => `<span class="tipo ${tipo}">${tipo}</span>`)
        .join("");

    // Marcar botón activo en el teclado azul
    const todosLosBotones = document.querySelectorAll(".btn-poke");
    todosLosBotones.forEach((b, i) => {
        b.classList.toggle("activo", i === indice);
    });
}

document.getElementById("btn-anterior").addEventListener("click", () => {
    const nuevoIndice = (indiceActual - 1 + pokemones.length) % pokemones.length;
    cargarPokemon(nuevoIndice);
});

document.getElementById("btn-siguiente").addEventListener("click", () => {
    const nuevoIndice = (indiceActual + 1) % pokemones.length;
    cargarPokemon(nuevoIndice);
});

// Iniciar con Bulbasaur (#001)
cargarPokemon(0);