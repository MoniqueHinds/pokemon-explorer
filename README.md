
# Pokémon Explorer

## Project Overview

Pokemon Explorer is an application created using
React and Next.js. It allows users to search for
Pokemon, view their information and build a team
of Pokemon.

This application uses PokeAPI to retrieve it's Pokemon
information including names, images, types and stats.

## Technologies Used

- Next.js
- React
- JavaScript
- CSS and CSS Modules
- PokeAPI

## Pages and Routing

### Home
introduces the website and includes a Learn More button.

### Explore
Displays Pokemon from the PokeAPI. Users can search 
Pokemon and add Pokemon to their team.

### My Team
Displays your selected Pokemon abd users can remove individual
Pokemon or clear the entire team.

### Pokemon Details
Uses dynamic routing through /pokemon/[id] to
display additional info like height, weight and base stats.

## Components

- Navbar.js - navigation between pages
- PokemonCard.js - displays Pokemon information and buttons
- TeamCard.js - displays selected Pokemon and a remove button

## State Management

React useState manages search results, loading states,
errors and selected Pokémon.

React Context in providers.js shares the selected
Pokémon team between pages.

Props pass Pokémon information and event handlers
between components.

## API Integration

Pokémon data is retrieved from:

https://pokeapi.co/api/v2/

The application uses fetch to retrieve JSON data
and display Pokémon information.

## Running the Project

1. Run npm install
2. Run npm run dev
3. Open http://localhost:3000

## Developer

Monique Hinds
CPAN144 Group Project
