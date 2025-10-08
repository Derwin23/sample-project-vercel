import React from 'react'
import { useTeam } from '../contexts/TeamContext'

export default function TeamView() {
  const { team, removePokemon } = useTeam()

  // Fill up to 6 total slots
  const emptySlots = Array.from({ length: 6 - team.length })

  return (
    <aside className="teamview">
      <h2>Your Team</h2>

      <div className="team-grid">
        {team.map((p) => (
          <div key={p.id} className="team-item" title="Click to remove" onClick={() => removePokemon(p.id)}>
            <div className="team-slot">
              <img src={p.sprite} alt={p.name} draggable="false" />
            </div>
            <div className="slot-name">{p.name}</div>
          </div>
        ))}

        {emptySlots.map((_, i) => (
          <div key={`empty-${i}`} className="team-item">
            <div className="team-slot empty"></div>
            <div className="slot-name empty">Empty</div>
          </div>
        ))}
      </div>

      <p className="hint">Click a Pokémon to remove it. Team saved automatically.</p>
    </aside>
  )
}
