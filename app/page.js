
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <main className="container">
      <h1>Welcome to Pokémon Explorer!</h1>

      <p>
        Discover your favourite Pokémon, explore their
        stats and types, and build your own Pokémon team!
      </p>

      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Learn More"}
      </button>

      {showMessage && (
        <p>
          Pokémon Explorer uses the PokéAPI to display
          real Pokémon information. Search for Pokémon
          and choose up to six to create your team!
        </p>
      )}

      <div className="home-link">
        <Link href="/explore">Start Exploring</Link>
      </div>
    </main>
  );
}
