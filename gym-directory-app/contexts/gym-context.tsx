'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Gym } from '@/data/gyms'

interface GymContextType {
  gyms: Gym[]
  addGym: (gym: Gym) => void
  deleteGym: (id: string) => void
}

const GymContext = createContext<GymContextType | null>(null)

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [gyms, setGyms] = useState<Gym[]>([])

  // ✅ load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('owner-gyms')
    if (stored) {
      setGyms(JSON.parse(stored))
    }
  }, [])

  // ✅ persist
  useEffect(() => {
    localStorage.setItem('owner-gyms', JSON.stringify(gyms))
  }, [gyms])

  const addGym = (gym: Gym) => {
    setGyms(prev => [...prev, gym])
  }

  const deleteGym = (id: string) => {
    setGyms(prev => prev.filter(gym => gym.id !== id))
  }

  return (
    <GymContext.Provider value={{ gyms, addGym, deleteGym }}>
      {children}
    </GymContext.Provider>
  )
}

export const useGyms = () => {
  const ctx = useContext(GymContext)
  if (!ctx) throw new Error('useGyms must be used inside GymProvider')
  return ctx
}
