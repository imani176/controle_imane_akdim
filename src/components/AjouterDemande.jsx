import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { ajouterDemande } from '../store/formationSlice'

const vide = { nomCandidat: '', formation: '', secteur: '', duree: '' }

function AjouterDemande() {
  const [form, setForm] = useState(vide)
  const dispatch = useDispatch()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(
      ajouterDemande({
        ...form,
        id: Date.now(),
        duree: Number(form.duree),
        statut: 'En attente',
      })
    )
    setForm(vide)
  }

  return (
    <form onSubmit={handleSubmit} className="row g-2">
      <div className="col-md">
        <input className="form-control" name="nomCandidat" placeholder="Nom du candidat" value={form.nomCandidat} onChange={handleChange} required />
      </div>
      <div className="col-md">
        <input className="form-control" name="formation" placeholder="Formation" value={form.formation} onChange={handleChange} required />
      </div>
      <div className="col-md">
        <input className="form-control" name="secteur" placeholder="Secteur" value={form.secteur} onChange={handleChange} required />
      </div>
      <div className="col-md">
        <input className="form-control" name="duree" type="number" min="1" placeholder="Durée" value={form.duree} onChange={handleChange} required />
      </div>
      <div className="col-md-auto">
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </div>
    </form>
  )
}

export default AjouterDemande
