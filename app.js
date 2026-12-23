const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");

const typeColors = { water: "blue", fire: "orange" };

searchBtn.addEventListener("click", searchPokemon);

function searchPokemon() {

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
        .then(response => {

            if (!response.ok) {
                throw new Error("Pokemon not found");
            }

            return response.json();
        })
        .then(data => {

            printType(data);

            message.textContent = "";

            displayPokemon(data);
        })
        .catch(error => {
            message.textContent = error.message;
        });
}

function printType(pokemon) {

    pokemon.types.forEach(t => {
        const type = t.type.name;
        const color = typeColors[type] || "gray";
        console.log(`%c${pokemon.name}: ${type}`, `color: ${color}`);
    });
}

function displayPokemon(pokemon) {

    const type = pokemon.types[0].type.name;
    const color = typeColors[type] || "black";

    pokemonList.innerHTML = `
        <div class="card">

            <h2>${pokemon.name}</h2>

            <img src="${pokemon.sprites.front_default}"
                 alt="${pokemon.name}">

            <p>ID: ${pokemon.id}</p>

            <p>Height: ${pokemon.height / 10} m</p>

            <p>Weight: ${pokemon.weight / 10} kg</p>

            <p style="color: ${color}">Type: ${type}</p>

        </div>
    `;
}