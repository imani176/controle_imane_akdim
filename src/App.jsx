import ProgrammeCan from './components/ProgrammeCan'
import AjouterDemande from './components/AjouterDemande'
import ListeDemandes from './components/ListeDemandes'

function App() {
  return (
    <div className="container py-4">
      {/* Exercice 1 */}
      <ProgrammeCan />

      <hr className="my-4" />

      {/* Exercice 2 */}
      <h2 className="mb-3">Demandes de formation</h2>
      <AjouterDemande />
      <ListeDemandes />
    </div>
  )
}

export default App
