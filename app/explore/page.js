
"use client";

import { useEffect, useState } from "react";
import PokemonCard from "../../components/PokemonCard";
import { useTeam } from "../providers";

export default function Explore() {
    const [pokemon, setPokemon] = useState([]);
    const [originalPokemon, setOriginalPokemon] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { team, addPokemon } = useTeam();

    // get the pokemon information from the api
    function formatPokemon(data) {
        return {
            id: data.id,
            name: data.name,
            image:
                data.sprites.other["official-artwork"].front_default ||
                data.sprites.front_default,
            types: data.types.map((t) => t.type.name),
            hp: data.stats[0].base_stat,
            attack: data.stats[1].base_stat,
            defense: data.stats[2].base_stat
        };
    }

    // load pokemon when the page opens
    useEffect(() => {
        let active = true;

        async function loadPokemon() {
            try {
                const response = await fetch(
                    "https://pokeapi.co/api/v2/pokemon?limit=18"
                );

                if (!response.ok) {
                    throw new Error("Could not load Pokémon");
                }

                const data = await response.json();

                // get the details for each pokemon
                const results = await Promise.all(
                    data.results.map(async (p) => {
                        const res = await fetch(p.url);

                        if (!res.ok) {
                            throw new Error("Could not load Pokémon details");
                        }

                        const details = await res.json();
                        return formatPokemon(details);
                    })
                );

                if (active) {
                    setPokemon(results);
                    setOriginalPokemon(results);
                }
            } catch (err) {
                if (active) {
                    setError("Could not load Pokémon. Please try again.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadPokemon();

        return () => {
            active = false;
        };
    }, []);

    // search pokemon by name or number
    async function handleSearch(e) {
        e.preventDefault();

        const name = search.trim().toLowerCase();

        if (name === "") {
            setPokemon(originalPokemon);
            setError("");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
            );

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error("Pokémon not found.");
                }

                throw new Error("Could not search Pokémon.");
            }

            const data = await response.json();

            setPokemon([formatPokemon(data)]);
        } catch (err) {
            setPokemon([]);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // show the original pokemon list again
    function clearSearch() {
        setSearch("");
        setPokemon(originalPokemon);
        setError("");
    }

    return (
        <main className="container">
            <h1>Explore Pokémon</h1>

            <p>
                Search for Pokémon by name or Pokédex number
                and add them to your team!
            </p>

            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Enter name or number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">Search</button>

                <button type="button" onClick={clearSearch}>
                    Clear
                </button>
            </form>

            <p>Your Team: {team.length}/6</p>

            {loading && <p>Loading Pokémon...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <div className="pokemon-grid">
                    {pokemon.map((p) => (
                        <PokemonCard
                            key={p.id}
                            pokemon={p}
                            onAdd={addPokemon}
                            isAdded={team.some(
                                (member) => member.id === p.id
                            )}
                            teamFull={team.length >= 6}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}
