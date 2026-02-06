'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGyms } from '@/contexts/gym-context'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function AddGymPage() {
  const router = useRouter()
  const { addGym } = useGyms()

  const [form, setForm] = useState({
    name: '',
    tagline: '',
    city: '',
    state: '',
    address: '',
    weeklyPrice: '',
    openingHours: '',
    trainers: '',
    equipment: '',
    amenities: '',
    image: '',
  })

  const handleSubmit = () => {
    addGym({
      id: Date.now().toString(),
      name: form.name,
      slug: form.name.toLowerCase().replace(/\s+/g, '-'),
      tagline: form.tagline,
      city: form.city,
      state: form.state,
      address: form.address,
      zipCode: '',
      radius: 5,

      rating: 0,
      totalReviews: 0,
      featured: false,

      photos: [
        form.image || '/placeholder.svg',
      ],

      trainers: Number(form.trainers),
      equipment: Number(form.equipment),

      amenities: form.amenities
        .split(',')
        .map(a => a.trim())
        .filter(Boolean),

      pricing: {
        weekly: Number(form.weeklyPrice),
        monthly: Number(form.weeklyPrice) * 4,
      },

      operatingHours: {
        weekdays: form.openingHours,
      },

      coordinates: {
        lat: 0,
        lng: 0,
      },
    })

    router.push('/') // 👉 redirect to HOME
  }

return (
  <div className="min-h-screen flex items-start justify-center bg-background">
    <div className="w-full max-w-2xl py-10 px-4">
      <Card className="p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">Add Gym</h1>

        <Input
          placeholder="Gym Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <Input
          placeholder="Tagline (e.g. Where Champions Are Made)"
          value={form.tagline}
          onChange={e => setForm({ ...form, tagline: e.target.value })}
        />

        <Input
          placeholder="Address"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="City"
            value={form.city}
            onChange={e => setForm({ ...form, city: e.target.value })}
          />
          <Input
            placeholder="State"
            value={form.state}
            onChange={e => setForm({ ...form, state: e.target.value })}
          />
        </div>

        <Input
          placeholder="Opening Hours (5:00 AM - 11:00 PM)"
          value={form.openingHours}
          onChange={e => setForm({ ...form, openingHours: e.target.value })}
        />

        <div className="grid grid-cols-3 gap-4">
          <Input
            type="number"
            placeholder="Weekly Price"
            value={form.weeklyPrice}
            onChange={e => setForm({ ...form, weeklyPrice: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Trainers"
            value={form.trainers}
            onChange={e => setForm({ ...form, trainers: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Equipment"
            value={form.equipment}
            onChange={e => setForm({ ...form, equipment: e.target.value })}
          />
        </div>

        <Input
          placeholder="Amenities (comma separated)"
          value={form.amenities}
          onChange={e => setForm({ ...form, amenities: e.target.value })}
        />

        <Input
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })}
        />

        <Button onClick={handleSubmit} className="w-full">
          Save Gym & Show on Home
        </Button>
      </Card>
    </div>
  </div>
)

  
}
