
export default function PokemonCard({
    pokemon,
    onAdd,
    isAdded,
    teamFull
}) {
    return (
        <div className="pokemon-card">
            <img
                src={pokemon.image}
                alt={pokemon.name}
                width="140"
                height="140"
            />

            <h3>
                {pokemon.name.charAt(0).toUpperCase() +
                    pokemon.name.slice(1)}
            </h3>

            <p>Pokédex #{pokemon.id}</p>
            <p>Type: {pokemon.types.join(", ")}</p>

            <p>HP: {pokemon.hp}</p>
            <p>Attack: {pokemon.attack}</p>
            <p>Defense: {pokemon.defense}</p>

            {/* disable button if pokemon is added or team is full */}
            <button
                onClick={() => onAdd(pokemon)}
                disabled={isAdded || teamFull}
            >
                {isAdded
                    ? "Added to Team"
                    : teamFull
                        ? "Team Full"
                        : "Add to Team"}
            </button>
        </div>
    );
}
