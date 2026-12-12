
"use client";

import { createContext, useContext, useState } from "react";

const TeamContext = createContext(null);

export function TeamProvider({ children }) {
    const [team, setTeam] = useState([]);

    // add pokemon to the team
    function addPokemon(pokemon) {
        setTeam((currentTeam) => {
            if (currentTeam.length >= 6) {
                return currentTeam;
            }

            // prevent duplicate pokemon
            if (currentTeam.some((p) => p.id === pokemon.id)) {
                return currentTeam;
            }

            return [...currentTeam, pokemon];
        });
    }

    // remove pokemon from the team
    function removePokemon(id) {
        setTeam((currentTeam) =>
            currentTeam.filter((p) => p.id !== id)
        );
    }

    // clear all pokemon from the team
    function clearTeam() {
        setTeam([]);
    }

    // share team data between pages
    return (
        <TeamContext.Provider
            value={{ team, addPokemon, removePokemon, clearTeam }}
        >
            {children}
        </TeamContext.Provider>
    );
}

export function useTeam() {
    return useContext(TeamContext);
}
