import nav from "./components/nav.js";
import footer from "./components/footer.js";

const root=document.getElementById('root');
const main = `<main class="min-h-100 bg-slate-300">
        <section>
            <h1>Pokedex</h1>
            <p>Here you can find all the details about your favourite Pokémon!</p>
        </section>
    </main>`;    

root.innerHTML = `${nav + main + footer}`;
    console.log(root);