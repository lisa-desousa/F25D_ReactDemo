import { useState, useEffect } from "react";

//Skapa en interface för att beskriva vårt pokemon-objekt (endast namn + bild)
interface Pokemon {
  name: string;
  image: string;
}

const PokeApp = () => {
  //state som håller och set:ar vår pokemon
  //initial värde är null då ingen pokemon blivit hämtad än. TSgenerics
  const [firstPokemon, setFirstPokemon] = useState<Pokemon | null>(null);

  //vill komma åt sidoeffekt (utanför react)
  useEffect(() => {
    const fetchFirstPokemon = async () => {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/3");
      const data = await response.json();
      //mappa egenskaper vi vill ha från API-svaret till vår typ: Pokemon så att TS kan kolla åt oss att vi inte missar något eller att vi sätter fel typer
      const pokemon: Pokemon = {
        name: data.name,
        image: data.sprites.front_default,
      };
      setFirstPokemon(pokemon);
    };
    fetchFirstPokemon();
  }, []);

  return (
    <>
      <h1>PokéApp</h1>
      {/* conditional render ifall vi har eller inte har datan från api:et tillgängligt, med ternary operator */}
      {firstPokemon ? (
        <>
          <p>{firstPokemon.name}</p>
          <img src={firstPokemon.image} alt={firstPokemon.name} />
        </>
      ) : (
        <p>Laddar...</p>
      )}
    </>
  );
};

export default PokeApp;
