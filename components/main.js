const main = `<main id="mainsection" class="min-h-100 bg-slate-300 container mt-5 mx-auto">
        <div class="flex-1 flex flex-col mt-5">
          <img src="pokemon-logo.png" alt="Pokemon Logo" class="w-1/2 mx-auto mb-5">
          <form>
           <input types="text" placeholder="search from 1 untill 150 or by name" id="search" class="bg-white caret-yellow-600 border-2 border-black-300 p-2 rounded w-80 mb-4 focus:outline-none focus:ring-5 focus:ring-yellow-500"/> 
           <button type="submit" id="search-btn" class="bg-yellow-300 hover:bg-yellow-500 text-blue-600 font-bold py-2 px-4 rounded ml-2 cursor-pointer">Search</button>
           <button type="button" id="random-btn" class="bg-yellow-300 hover:bg-yellow-500 text-blue-600 font-bold py-2 px-4 rounded ml-2 cursor-pointer">Get Lucky!</button>
          </form>
          <div class="loading  D-none ">
            <img src="pokeball.png" alt="pokeball" class="flex items-strech-py-20 p-10 w-32 animate-[wiggle_1s_ease-in-out_infinite] animate-spin pokeball">
          </div>
          <div class="results active">
            <!--<div class="pokebox found">
              <span class="closebox">x</span>
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" alt="pokemon" class="w-32">
              <h3 class="text-2xl font-bold">Bulbasaur</h3>
              <p class="pokenumber">#001</p>
            </div> -->
          </div>

           
        </div>
    </main>`;

export default main;