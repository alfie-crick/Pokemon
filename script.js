const infotextEl = document.getElementById("Pokimon-names");
const containerEl = document.getElementById("pokemon-container");
const titleEl = document.getElementById("title");
const listEl = document.getElementById("pokemon-list");
const cardEl = document.getElementById("card");
const nameEl = document.getElementById("pokemon-name");


async function fetchPokemonList() {
    try {
        infotextEl.style.display = "block";
        containerEl.style.display = "none";
        infotextEl.innerText = "Loading Pokémon...";

        const url = "https://pokeapi.co/api/v2/pokemon";
        const response = await fetch(url);
        const data = await response.json();

        const detailUrl = data.results[0].url;

        const pokemonResponse = await fetch(detailUrl);
        const pokemonData = await pokemonResponse.json();

        infotextEl.style.display = "none";
        containerEl.style.display = "block";

        listEl.innerHTML = "";

        data.results.forEach(async(pokemon) => {
            const name = document.createElement("h1");
            name.innerText = pokemon.name;
            const imageEndpoint = `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`;
            const card = document.createElement("card");
            card.className = "card";

            const imageE1 = document.createElement("img");
            const imgresponse = await fetch(imageEndpoint);
            const data = await imgresponse.json();

            const stats = document.createElement("h3")
            stats.innerText = `Base Statistics`

            const hp = document.createElement("h6");
            const hpE1 = data.stats[0].base_stat;
            hp.innerText = `HP: ${hpE1}`;
            
            const attack = document.createElement("h6");
            const attackE1 = data.stats[1].base_stat;
            attack.innerText = `Attack: ${attackE1}`;

            const defence = document.createElement("h6");
            const defenceE1 = data.stats[2].base_stat;
            defence.innerText = `Defence: ${defenceE1}`;
            
            const sattack = document.createElement("h6");
            const sattackE1 = data.stats[3].base_stat;
            sattack.innerText = `Special Attack: ${sattackE1}`;

            const sdefence = document.createElement("h6");
            const sdefenceE1 = data.stats[4].base_stat;
            sdefence.innerText = `Special Defence: ${sdefenceE1}`;

            const speed = document.createElement("h6");
            const speedE1 = data.stats[5].base_stat;
            speed.innerText = `Speed: ${speedE1}`;

            const height = document.createElement("h2");
            const heightE1 = data.height;
            height.innerHTML = `Height: ${heightE1}`;

            const weight = document.createElement("h2");
            const weightE1 = data.weight;
            weight.innerHTML = `weight: ${weightE1}`;

            const xp = document.createElement("h4");
            const xpE1 = data.base_experience;
            xp.innerHTML = `XP: ${xpE1}`;

            const line = document.createElement(("h5"));

            const imageurl = data.sprites.other["official-artwork"].front_default;
            imageE1.src = imageurl;
            imageE1.style.width = "60%";
            imageE1.style.display = "block";
            imageE1.style.margin = "0 auto";
            imageE1.style.height = "auto";

            card.appendChild(name);
            card.appendChild(xp);
            card.appendChild(imageE1);
            card.appendChild(height);            
            card.appendChild(weight)
            card.appendChild(line);
            card.appendChild(stats);
            card.appendChild(hp);
            card.appendChild(defence); 
            card.appendChild(attack);
            card.appendChild(sattack);
            card.appendChild(sdefence);
            card.appendChild(speed);            
            listEl.appendChild(card);
        });

    } catch (error) {
        console.log(error);
        infotextEl.innerText = "An error happened, try again later.";
    }
}

async function getPokemonImage() {

}

getPokemonImage();

fetchPokemonList();