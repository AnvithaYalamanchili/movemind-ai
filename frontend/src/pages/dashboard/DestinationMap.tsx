
import { useEffect, useState } from 'react'
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'

type DestinationMapProps = {
  city: string
  state: string
  country: string
  neighborhood?: string
}

type Coordinates = {
  lat: number
  lon: number
}

const destinationIcon = L.divIcon({
  className: 'destination-marker',
  html: `
    <div style="
      width: 34px;
      height: 34px;
      background: #D4774C;
      border: 4px solid #F1EFE5;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 3px 12px rgba(0,0,0,0.25);
    ">
      <div style="
        width: 8px;
        height: 8px;
        background: #F1EFE5;
        border-radius: 50%;
        margin: 9px auto;
      "></div>
    </div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
})

function MapCenter({ coordinates }: { coordinates: Coordinates }) {
  const map = useMap()

  useEffect(() => {
    map.setView([coordinates.lat, coordinates.lon], 13)
  }, [coordinates, map])

  return null
}

function DestinationMap({
  city,
  state,
  country,
  neighborhood,
}: DestinationMapProps) {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const findDestination = async () => {
      if (!city && !neighborhood) {
        setError('No destination location was provided.')
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError('')
      setCoordinates(null)

      const locationParts = [
        neighborhood,
        city,
        state,
        country,
      ].filter(Boolean)

      const searchLocation = locationParts.join(', ')

      try {
        const searchParams = new URLSearchParams({
          q: searchLocation,
          format: 'jsonv2',
          limit: '1',
        })

        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?${searchParams.toString()}`
        )

        if (!response.ok) {
          throw new Error('Unable to locate this destination.')
        }

        const results = await response.json()

        if (!results.length && neighborhood) {
          // If the neighborhood cannot be found, try the city.
          const cityParams = new URLSearchParams({
            q: [city, state, country].filter(Boolean).join(', '),
            format: 'jsonv2',
            limit: '1',
          })

          const cityResponse = await fetch(
            `https://nominatim.openstreetmap.org/search?${cityParams.toString()}`
          )

          if (!cityResponse.ok) {
            throw new Error('Unable to locate this destination.')
          }

          const cityResults = await cityResponse.json()

          if (!cityResults.length) {
            throw new Error('We could not find this location.')
          }

          setCoordinates({
            lat: Number(cityResults[0].lat),
            lon: Number(cityResults[0].lon),
          })
        } else if (results.length) {
          setCoordinates({
            lat: Number(results[0].lat),
            lon: Number(results[0].lon),
          })
        } else {
          throw new Error('We could not find this location.')
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong while locating your destination.'
        )
      } finally {
        setIsLoading(false)
      }
    }

    findDestination()
  }, [city, state, country, neighborhood])

  const locationName = [
    neighborhood,
    city,
    state,
  ].filter(Boolean).join(', ')

  if (isLoading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center bg-[#E7E3D5] lg:min-h-[520px]">
        <p className="text-sm text-[#55766A]">
          Locating your destination...
        </p>
      </div>
    )
  }

  if (error || !coordinates) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 bg-[#E7E3D5] p-6 text-center lg:min-h-[520px]">
        <span className="text-3xl">⌖</span>
        <p className="text-sm font-semibold text-[#1B493C]">
          Destination map unavailable
        </p>
        <p className="max-w-xs text-xs text-[#788477]">
          {error || 'We could not find your destination.'}
        </p>
      </div>
    )
  }

  return (
    <div className="relative min-h-[320px] lg:min-h-[520px]">
      <MapContainer
        center={[coordinates.lat, coordinates.lon]}
        zoom={13}
        scrollWheelZoom={false}
        className="h-[320px] w-full lg:h-[520px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapCenter coordinates={coordinates} />

        <Marker
          position={[coordinates.lat, coordinates.lon]}
          icon={destinationIcon}
        >
          <Popup>
            <div>
              <strong>{city}</strong>
              {neighborhood && <p>{neighborhood}</p>}
              {state && <p>{state}</p>}
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      <div className="absolute bottom-5 left-5 z-[1000] rounded-lg bg-[#F1EFE5] px-4 py-3 shadow-lg">
        <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#9A806B]">
          Your destination
        </p>
        <p className="mt-1 text-sm font-semibold text-[#1B493C]">
          {locationName}
        </p>
      </div>
    </div>
  )
}

export default DestinationMap
