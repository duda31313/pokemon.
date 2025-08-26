import { useState,useEffect } from "react";
import './Pokedex.css'
export default function Pokedex() {
    const [pokemons, setPokemons] = useState([])

    async function buscarPokemon() {
        const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1025')
        const dados = await resposta.json()
        setPokemons(dados.results)
    }
    useEffect(() => {
        buscarPokemon()
    }, [])

    return (
        <div style={{ padding: "20px" }}>
            <img 
                src={"https://raw.githubsercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png"}
            />
            <h2>Lista de pokémon (API)</h2>
            <ul className="poke__grid">
                {pokemons.map(pokemon => (
                    <li  className='poke__card' key={pokemon.id}>{pokemon.name}</li>              ))}
            </ul>
        </div>
    )}