import { describe, it, expect } from 'vitest'
import reducer, { ajouterDemande, accepterDemande, supprimerDemande } from './formationSlice'

describe('formationSlice', () => {
  const debut = reducer(undefined, { type: 'init' })

  it('ajoute une demande', () => {
    const state = reducer(debut, ajouterDemande({ id: 2, statut: 'En attente' }))
    expect(state.demandes).toHaveLength(2)
  })

  it('accepte une demande', () => {
    const state = reducer(debut, accepterDemande(1))
    expect(state.demandes[0].statut).toBe('Acceptée')
  })

  it('supprime seulement une demande en attente', () => {
    expect(reducer(debut, supprimerDemande(1)).demandes).toHaveLength(0)
    const acceptee = reducer(debut, accepterDemande(1))
    expect(reducer(acceptee, supprimerDemande(1)).demandes).toHaveLength(1)
  })
})
