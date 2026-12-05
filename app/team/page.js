
"use client";

import Link from "next/link";
import { useTeam } from "../providers";
import TeamCard from "../../components/TeamCard";

export default function Team() {
    const { team, removePokemon } = useTeam();

    return (
        <main className="container">
            <h1>My Pokémon Team</h1>

            <p>
                You have selected {team.length} out of 6 Pokémon.
            </p>

            {team.length === 0 ? (
                <div>
                    <p>Your team is empty!</p>

                    <div className="home-link">
                        <Link href="/explore">
                            Explore Pokémon
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="pokemon-grid">
                    {team.map((p) => (
                        <TeamCard
                            key={p.id}
                            pokemon={p}
                            onRemove={removePokemon}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}
