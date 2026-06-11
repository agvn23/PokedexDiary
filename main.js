import nav from "./components/nav.js";
import main from "./components/main.js";
import footer from "./components/footer.js";

//fetch("https://pokeapi.co/api/v2/pokemon")
//.then(response => response.json())
//.then(data => console.log(data))
//.catch(error => console.error('Error:', error));
const root = document.getElementById('root');


root.innerHTML = nav + main + footer;
const form = document.querySelector('form');
const loading = document.querySelector('.loading');
const search = document.getElementById('search');
const results = document.querySelector('.results');
const homeLi = document.getElementById('home');
const pokedexLi = document.getElementById('pokedex');

const mainSection = document.getElementById('mainsection');

homeLi.addEventListener('click', () => {
    mainSection.innerHTML = `<main class="min-h-100 bg-slate-300 container mt-5 mx-auto">
        <div class="flex-1 flex flex-col mt-5">
          <h1 class="text-3xl text-center font-bold mb-4">Pokémon</h1> 
          <button id="fetch-poke" class="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded w-full mb-4 cursor-pointer">Fetch Pokémon</button>
          <ul id="todo-list" class="flex-1 overflow-y-auto space-y-2"></ul>
        </div>
    </main>`;

    const button = document.getElementById('fetch-poke');
    const ul = document.getElementById('todo-list');
    const path = "https://pokeapi.co/api/v2/pokemon";
    let pokeId = 1;

    button.addEventListener('click', () => {
        button.disabled = true;
        button.classList.remove('bg-gray-700', 'hover:bg-gray-600');
        button.classList.add('bg-gray-300', 'hover:bg-gray-400');

        fetch("https://pokeapi.co/api/v2/pokemon")
        .then((res) => {
            if (!res.ok) throw new Error('Something went wrong');
            return res.json();
        })  
        .then((data) => {
            console.log(data);
            const li = document.createElement('li');
            li.classList.add(
                'flex',
                'items-center',
                'justify-around',
                'p-2',
                'bg-gray-100',
                'rounded',
            );
            li.innerHTML = `<div class='capitalize'>${data.species.name}</div><img src='${data.sprites.front_default}'/>`;
            ul.appendChild(li);
            li.scrollIntoView({ behavior: 'smooth', block: 'end' });
            pokeId++;
            button.classList.remove('bg-gray-300', 'hover:bg-gray-400');
            button.classList.add('bg-gray-700', 'hover:bg-gray-600');
            button.disabled = false;
        })
        .catch((err) => {
            console.error(err);
        });
    });
});

pokedexLi.addEventListener('click', () => {
    window.location.href = 'pokedex.html';
}); 

form.addEventListener('submit', (e) => {
    e.preventDefault();
    loading.classList.remove('d-none')
    loadPokemon();
})

const getPokemon = async (URI, text) => {
    try {
      const res = await fetch(URI);
      if (!res.ok || !text || text <= 0 || text >= 150)
        throw 'Please only numbers between 1 and 150 or type the name correctly';

      const data = await res.json();
      console.log(data);
      const {id,name, sprites: {other: {dream_world: {front_default}}}} = data;

      setTimeout(() => {
        loading.classList.add('d-none');
        result.className = 'results active';
        result.innerHTML = `
            <div class="pokebox found">
                <span class="closebox">x</span>
                <img src="${front_default}" alt="${name}" class="w-32">
                <h3 class="text-2xl font-bold">${name}</h3>
                <p class="pokenumber">#${id.toString().padStart(3, '0')}</p>
            </div>`;
        search.value = null;
      }, 1600);

    } catch (error) {
      console.log(error);
    }
}



function loadPokemon() {
    let text = search.value.trim();
    if(isNaN(text)) text = text.toLowerCase();
    const URI = `https://pokeapi.co/api/v2/pokemon/${text}`;
    getPokemon(URI, text);
}
