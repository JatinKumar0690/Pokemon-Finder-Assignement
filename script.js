const searchBtn = document.querySelector(".get-button");
const inputNum = document.querySelector(".input");
const imageContent = document.querySelector(".image-content");


const fetchPokemon = async (pokemonNumber) => {
    imageContent.innerHTML = ''
    try { const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNumber}`);
    if(!response.ok) {
        throw new Error("Error Coming");
    }
    let data = await response.json();
    console.log(data);
    let pokemonCard = document.createElement('div');
    pokemonCard.classList.add('pokemon-card');
    const pokemonName = data.name;
    const pokemonImage = data.sprites.other['official-artwork'].front_default;
    const pokemonId = data.id;
    const pokemonType = data.types.map(typeInfo => typeInfo.type.name).join(', ');

    pokemonCard.innerHTML = `
    <div class="card-image">
    <img src = "${pokemonImage}" alt = "${pokemonName}">
    </div>
    <div class="card-details">
                <h2 class="pokemon-name">${pokemonName}</h2>
                <p class="pokemon-id">#${pokemonId}</p>
                <p class="pokemon-type">Type(s): ${pokemonType}</p>
    </div>
    `;
    imageContent.appendChild(pokemonCard);
} catch (error){
    console.log("Error occured")
    imageContent.innerHTML = `<p class="error-message">Error: ${error.message}</p>`;
}
}


searchBtn.addEventListener('click', () => {
    fetchPokemon(inputNum.value);
});
