
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function PokemonDetails() {
  const { id } = useParams();

  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // get pokemon details from the api
  useEffect(() => {
    async function loadPokemon() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );

        if (!response.ok) {
          throw new Error("Pokémon not found");
        }

        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPokemon();
  }, [id]);

  if (loading) {
    return <main className="container">Loading Pokémon...</main>;
  }

  if (error) {
    return <main className="container">{error}</main>;
  }

  return (
    <main className="container">
      <h1>
        {pokemon.name.charAt(0).toUpperCase() +
          pokemon.name.slice(1)}
      </h1>

      <img
        src={
          pokemon.sprites.other["official-artwork"]
            .front_default
        }
        alt={pokemon.name}
        width="220"
        height="220"
      />

      <h2>Pokédex #{pokemon.id}</h2>

      <p>
        Type: {pokemon.types.map((t) => t.type.name).join(", ")}
      </p>

      <p>Height: {pokemon.height / 10} m</p>
      <p>Weight: {pokemon.weight / 10} kg</p>

      <h2>Base Stats</h2>

      {pokemon.stats.map((stat) => (
        <p key={stat.stat.name}>
          {stat.stat.name}: {stat.base_stat}
        </p>
      ))}

      <div className="home-link">
        <Link href="/explore">Back to Explore</Link>
      </div>
    </main>
  );
}
