import { useEffect, useState } from 'react'

const API_URL = 'https://api.can2025.ma/programme'

function ProgrammeCan() {
  const [matchs, setMatchs] = useState([])
  const [recherche, setRecherche] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Erreur API')
        return res.json()
      })
      .then((data) => setMatchs(data))
      .catch(() => {
        
        fetch('/programme.json')
          .then((res) => res.json())
          .then((data) => setMatchs(data))
      })
  }, [])

  const resultat = matchs.filter((m) => {
    const texte = recherche.toLowerCase()
    return (
      m.equipe1.toLowerCase().includes(texte) ||
      m.equipe2.toLowerCase().includes(texte)
    )
  })

  return (
    <div>
      <h2 className="mb-3">Programme des matchs - CAN Maroc 2025</h2>
      <label className="form-label">Rechercher le programme d'une équipe (ex : Maroc)</label>
      <input
        type="text"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="form-control mb-3"
      />

      {resultat.map((m) => (
        <div key={m.id} className="border rounded p-3 mb-2">
          <strong>{m.equipe1} vs {m.equipe2}</strong>
          <br />
          {m.date} à {m.heure}
          <br />
          {m.stade} - {m.ville}
        </div>
      ))}
    </div>
  )
}

export default ProgrammeCan
