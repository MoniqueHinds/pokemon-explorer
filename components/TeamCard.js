
export default function TeamCard({ pokemon, onRemove }) {
    return (
        <div className="pokemon-card">
            <img
                src={pokemon.image}
                alt={pokemon.name}
                width="140"
                height="140"
                loading="lazy"
            />

            <h3>
                {pokemon.name.charAt(0).toUpperCase() +
                    pokemon.name.slice(1)}
            </h3>

            <p>Type: {pokemon.types.join(", ")}</p>
            <p>HP: {pokemon.hp}</p>
            <p>Attack: {pokemon.attack}</p>

            <button onClick={() => onRemove(pokemon.id)}>
                Remove from Team
            </button>
        </div>
    );
}
