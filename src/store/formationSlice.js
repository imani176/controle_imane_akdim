import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  demandes: [
    {
      id: 1,
      nomCandidat: 'Mohamed El Amrani',
      formation: 'Développement Web',
      secteur: 'Digital & Intelligence Artificielle',
      duree: 12,
      statut: 'En attente',
    },
  ],
}

const formationSlice = createSlice({
  name: 'formation',
  initialState,
  reducers: {
    // Create
    ajouterDemande: (state, action) => {
      state.demandes.push(action.payload)
    },
    // Update
    modifierDemande: (state, action) => {
      const index = state.demandes.findIndex((d) => d.id === action.payload.id)
      if (index !== -1) state.demandes[index] = action.payload
    },
    accepterDemande: (state, action) => {
      const demande = state.demandes.find((d) => d.id === action.payload)
      if (demande) demande.statut = 'Acceptée'
    },
    refuserDemande: (state, action) => {
      const demande = state.demandes.find((d) => d.id === action.payload)
      if (demande) demande.statut = 'Refusée'
    },
    // Delete (seulement si "En attente")
    supprimerDemande: (state, action) => {
      state.demandes = state.demandes.filter(
        (d) => d.id !== action.payload || d.statut !== 'En attente'
      )
    },
  },
})

export const {
  ajouterDemande,
  modifierDemande,
  accepterDemande,
  refuserDemande,
  supprimerDemande,
} = formationSlice.actions

export default formationSlice.reducer
