async function fetchPokemons() {
    const api = "https://pokeapi.co/api/v2/pokemon?limit=10";
    
    const container = document.getElementById("container");
    
    const response = await fetch(api);
    const data = await response.json();

    for (const pokemon of data.results) {
        
        const detailsResponse = await fetch(pokemon.url);
        
        const detailsData = await detailsResponse.json(); 

        const abilityName = detailsData.abilities[0].ability.name;
        
        const imageSrc = detailsData.sprites.other['official-artwork'].front_default;

        const pokemonCard = document.createElement("div");
        pokemonCard.className = "card";

        pokemonCard.innerHTML = `
            <img src="${imageSrc}" alt="${pokemon.name}">
            <h3>${pokemon.name}</h3>
            <p>${abilityName}</p>
        `;
        container.appendChild(pokemonCard);
    }
}
fetchPokemons();