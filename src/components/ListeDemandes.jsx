import { useSelector, useDispatch } from 'react-redux'
import { accepterDemande, refuserDemande, supprimerDemande } from '../store/formationSlice'

const couleurs = {
  'En attente': 'text-bg-secondary',
  'Acceptée': 'text-bg-success',
  'Refusée': 'text-bg-danger',
}

function ListeDemandes() {
  const demandes = useSelector((state) => state.formation.demandes)
  const dispatch = useDispatch()

  return (
    <table className="table table-bordered table-striped align-middle mt-3">
      <thead className="table-dark">
        <tr>
          <th>Candidat</th>
          <th>Formation</th>
          <th>Secteur</th>
          <th>Durée</th>
          <th>Statut</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {demandes.map((d) => (
          <tr key={d.id}>
            <td>{d.nomCandidat}</td>
            <td>{d.formation}</td>
            <td>{d.secteur}</td>
            <td>{d.duree}</td>
            <td>
              <span className={`badge ${couleurs[d.statut]}`}>{d.statut}</span>
            </td>
            <td>
              <button className="btn btn-success btn-sm me-1" onClick={() => dispatch(accepterDemande(d.id))}>Accepter</button>
              <button className="btn btn-warning btn-sm me-1" onClick={() => dispatch(refuserDemande(d.id))}>Refuser</button>
              {d.statut === 'En attente' && (
                <button className="btn btn-danger btn-sm" onClick={() => dispatch(supprimerDemande(d.id))}>Supprimer</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ListeDemandes
