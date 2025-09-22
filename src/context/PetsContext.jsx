import React, { createContext, useContext, useEffect, useState } from 'react'

const PetsContext = createContext()

export function PetsProvider({ children }) {
  const [pets, setPets] = useState([])
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites') || '[]')
    } catch (e) {
      return []
    }
  })

  const [adoptedPets, setAdoptedPets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('adoptedPets') || '[]')
    } catch (e) {
      return []
    }
  })

  // Load pets from pets.json
  useEffect(() => {
    fetch('/pets.json')
      .then(res => res.json())
      .then(data => setPets(data))
      .catch(() => setPets([]))
  }, [])

  // Persist favorites
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // Persist adopted pets
  useEffect(() => {
    localStorage.setItem('adoptedPets', JSON.stringify(adoptedPets))
  }, [adoptedPets])

  // Toggle favorites
  const toggleFavorite = (petId) => {
    setFavorites(prev =>
      prev.includes(petId) ? prev.filter(id => id !== petId) : [...prev, petId]
    )
  }

  // Adopt a pet
  const adoptPet = (petId) => {
    if (!adoptedPets.includes(petId)) {
      setAdoptedPets(prev => [...prev, petId])
    }
  }

  // Add a new pet
  const addPet = (newPet) => {
    const petWithId = { id: Date.now(), ...newPet }
    setPets(prev => [...prev, petWithId])
  }

  return (
    <PetsContext.Provider
      value={{ pets, favorites, toggleFavorite, adoptedPets, adoptPet, addPet }}
    >
      {children}
    </PetsContext.Provider>
  )
}

export const usePets = () => useContext(PetsContext)
