import React from "react";
import Pokedex from "./components/Pokedex";
import TeamView from "./components/TeamView";

export default function App() {
  return (
    <div className="app">
      {/* 🌈 Header */}
      <header className="header">
        <h1>Pokémon Team Builder</h1>
      </header>

      {/* ⚙️ Main Layout */}
      <main className="main-layout">
        {/* 🧩 Team Section (Top) */}
        <TeamView />

        {/* 🔍 Pokédex Section (Below) */}
        <Pokedex />
      </main>

      {/* ⚡ Footer */}
      <footer className="footer">Built with PokéAPI</footer>
    </div>
  );
}
