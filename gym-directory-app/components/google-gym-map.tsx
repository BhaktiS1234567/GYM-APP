'use client'

import { Gym } from '@/data/gyms'
import { Card } from '@/components/ui/card'
import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    google: any
  }
}

export function GoogleGymMap({ gym }: { gym: Gym }) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gym || !mapRef.current) return

    const loadMap = () => {
      const location = {
        lat: gym.coordinates.lat,
        lng: gym.coordinates.lng,
      }

      const map = new window.google.maps.Map(mapRef.current!, {
        zoom: 13,
        center: location,
      })

      new window.google.maps.Marker({
        position: location,
        map,
        title: gym.name,
      })
    }

    if (!window.google) {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_KEY`
      script.async = true
      script.onload = loadMap
      document.head.appendChild(script)
    } else {
      loadMap()
    }
  }, [gym])

  return (
    <Card className="overflow-hidden">
      <div ref={mapRef} className="h-[400px]" />
      <div className="p-4 border-t">
        <div className="flex gap-2 items-center">
          <MapPin className="h-4 w-4 text-primary" />
          <span>{gym.city}, {gym.state}</span>
        </div>
      </div>
    </Card>
  )
}
