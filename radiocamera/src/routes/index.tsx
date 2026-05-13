import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Radio,
  MapPin,
  Clock,
  Volume2,
  VolumeX,
  Loader2,
  ChevronRight,
  Play,
  Square,
  Video,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: CapitalMonitor,
})

interface City {
  id: string
  name: string
  country: string
  countryCode: string
  avenue: string
  flag: string
  lat: number
  lng: number
  timezone: string
  description: string
  camUrl: string | null
}

const CITIES: City[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    countryCode: 'FR',
    avenue: 'Champs-Élysées',
    flag: '🇫🇷',
    lat: 48.8698,
    lng: 2.3078,
    timezone: 'Europe/Paris',
    description: 'The world\'s most famous boulevard, 1.9 km of luxury boutiques, cafés & the Arc de Triomphe.',
    camUrl: 'https://www.youtube.com/embed/7XaF1NGnrzc?autoplay=1&mute=1',
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    avenue: 'The Mall',
    flag: '🇬🇧',
    lat: 51.5014,
    lng: -0.1419,
    timezone: 'Europe/London',
    description: 'Royal processional route from Trafalgar Square to Buckingham Palace.',
    camUrl: 'https://www.youtube.com/embed/DUJlUfX0skE?autoplay=1&mute=1',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    avenue: 'Shibuya Crossing',
    flag: '🇯🇵',
    lat: 35.6595,
    lng: 139.7004,
    timezone: 'Asia/Tokyo',
    description: 'The world\'s busiest pedestrian crossing — up to 3,000 people cross at once.',
    camUrl: 'https://www.youtube.com/embed/dfVK7ld38Ys?autoplay=1&mute=1',
  },
  {
    id: 'washington',
    name: 'Washington D.C.',
    country: 'United States',
    countryCode: 'US',
    avenue: 'Pennsylvania Avenue',
    flag: '🇺🇸',
    lat: 38.8977,
    lng: -77.0366,
    timezone: 'America/New_York',
    description: 'America\'s Main Street, linking the White House to the Capitol Building.',
    camUrl: 'https://www.youtube.com/embed/lHkebfwmC4U?autoplay=1&mute=1',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    countryCode: 'IT',
    avenue: 'Via del Corso',
    flag: '🇮🇹',
    lat: 41.9028,
    lng: 12.4814,
    timezone: 'Europe/Rome',
    description: 'Rome\'s premier shopping street cutting through the historic centre.',
    camUrl: 'https://www.youtube.com/embed/uuGXJIrYIFY?autoplay=1&mute=1',
  },
  {
    id: 'madrid',
    name: 'Madrid',
    country: 'Spain',
    countryCode: 'ES',
    avenue: 'Gran Vía',
    flag: '🇪🇸',
    lat: 40.4201,
    lng: -3.7051,
    timezone: 'Europe/Madrid',
    description: 'Madrid\'s grand boulevard of theatres, cinemas, and Art Deco architecture.',
    camUrl: null,
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    countryCode: 'DE',
    avenue: 'Unter den Linden',
    flag: '🇩🇪',
    lat: 52.5166,
    lng: 13.3909,
    timezone: 'Europe/Berlin',
    description: 'Berlin\'s historic boulevard from Humboldt University to the Brandenburg Gate.',
    camUrl: 'https://www.youtube.com/embed/IRqboacDNFg?autoplay=1&mute=1',
  },
  {
    id: 'buenos-aires',
    name: 'Buenos Aires',
    country: 'Argentina',
    countryCode: 'AR',
    avenue: 'Av. 9 de Julio',
    flag: '🇦🇷',
    lat: -34.6037,
    lng: -58.3816,
    timezone: 'America/Argentina/Buenos_Aires',
    description: 'Claimed as the world\'s widest avenue — 16 lanes across in the heart of BA.',
    camUrl: 'https://www.youtube.com/embed/r-P7GGcHn9g?autoplay=1&mute=1',
  },
  {
    id: 'moscow',
    name: 'Moscow',
    country: 'Russia',
    countryCode: 'RU',
    avenue: 'Tverskaya Street',
    flag: '🇷🇺',
    lat: 55.7636,
    lng: 37.6086,
    timezone: 'Europe/Moscow',
    description: 'Moscow\'s main thoroughfare connecting the Kremlin to Pushkin Square.',
    camUrl: null,
  },
  {
    id: 'mexico-city',
    name: 'Mexico City',
    country: 'Mexico',
    countryCode: 'MX',
    avenue: 'Paseo de la Reforma',
    flag: '🇲🇽',
    lat: 19.4270,
    lng: -99.1678,
    timezone: 'America/Mexico_City',
    description: 'Modelled after the Champs-Élysées, linking Chapultepec Park to the historic centre.',
    camUrl: null,
  },
  {
    id: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    countryCode: 'EG',
    avenue: 'Corniche El Nil',
    flag: '🇪🇬',
    lat: 30.0444,
    lng: 31.2357,
    timezone: 'Africa/Cairo',
    description: 'Cairo\'s riverside promenade along the Nile, the city\'s pulse after dark.',
    camUrl: null,
  },
  {
    id: 'seoul',
    name: 'Seoul',
    country: 'South Korea',
    countryCode: 'KR',
    avenue: 'Myeongdong Street',
    flag: '🇰🇷',
    lat: 37.5636,
    lng: 126.9869,
    timezone: 'Asia/Seoul',
    description: 'Korea\'s premier shopping and entertainment district, bustling day and night.',
    camUrl: 'https://www.youtube.com/embed/-JhoMGoAfFc?autoplay=1&mute=1',
  },
]

interface RadioStation {
  stationuuid: string
  name: string
  url: string
  url_resolved: string
  favicon: string
  tags: string
  votes: number
  bitrate: number
  codec: string
}


function useLocalTime(timezone: string) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [timezone])
  return time
}

function CityCard({
  city,
  selected,
  onClick,
}: {
  city: City
  selected: boolean
  onClick: () => void
}) {
  const time = useLocalTime(city.timezone)
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 border-b border-zinc-800 transition-colors flex items-center gap-3 group ${
        selected
          ? 'bg-emerald-900/30 border-l-2 border-l-emerald-400'
          : 'hover:bg-zinc-800/60 border-l-2 border-l-transparent'
      }`}
    >
      <span className="text-2xl flex-shrink-0">{city.flag}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span
            className={`font-semibold text-sm ${selected ? 'text-emerald-300' : 'text-zinc-200'}`}
          >
            {city.name}
          </span>
          <span className="text-xs text-zinc-500 font-mono tabular-nums">{time}</span>
        </div>
        <div className="text-xs text-zinc-500 truncate">{city.avenue}</div>
      </div>
      <ChevronRight
        className={`w-4 h-4 flex-shrink-0 transition-colors ${selected ? 'text-emerald-400' : 'text-zinc-700 group-hover:text-zinc-500'}`}
      />
    </button>
  )
}

function RadioPlayer({ city }: { city: City }) {
  const [stations, setStations] = useState<RadioStation[]>([])
  const [loading, setLoading] = useState(false)
  const [activeStation, setActiveStation] = useState<RadioStation | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const previousCityRef = useRef<string | null>(null)

  const fetchStations = useCallback(async (countryCode: string) => {
    setLoading(true)
    setError(null)
    try {
      const url = `https://de1.api.radio-browser.info/json/stations/bycountrycodeexact/${countryCode}?limit=10&hidebroken=true&order=votes&reverse=true&has_geo_info=false`
      const res = await fetch(url, {
        headers: { 'User-Agent': 'CapitalMonitor/1.0' },
      })
      if (!res.ok) throw new Error('Failed to fetch stations')
      const data: RadioStation[] = await res.json()
      setStations(data.filter((s) => s.url_resolved || s.url))
    } catch {
      setError('Could not load radio stations. Try another city.')
      setStations([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (previousCityRef.current !== city.id) {
      previousCityRef.current = city.id
      // Stop current audio
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
      setPlaying(false)
      setActiveStation(null)
      fetchStations(city.countryCode)
    }
  }, [city.id, city.countryCode, fetchStations])

  const playStation = (station: RadioStation) => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
    }
    const audio = audioRef.current
    audio.pause()
    audio.src = station.url_resolved || station.url
    audio.muted = muted
    audio.play().catch(() => {
      // Some streams require direct browser interaction; silently ignore
    })
    setActiveStation(station)
    setPlaying(true)
  }

  const stopStation = () => {
    audioRef.current?.pause()
    setPlaying(false)
  }

  const toggleMute = () => {
    if (audioRef.current) audioRef.current.muted = !muted
    setMuted(!muted)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-semibold text-zinc-200">Radio Stations</span>
          <span className="text-xs text-zinc-500">— {city.country}</span>
        </div>
        {playing && (
          <button onClick={toggleMute} className="text-zinc-400 hover:text-zinc-200 transition-colors">
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}
      </div>

      {activeStation && playing && (
        <div className="px-4 py-3 bg-emerald-900/20 border-b border-emerald-800/40 flex items-center gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600/20 border border-emerald-600/40 flex items-center justify-center">
            {activeStation.favicon ? (
              <img
                src={activeStation.favicon}
                alt=""
                className="w-5 h-5 rounded-full object-contain"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            ) : (
              <Radio className="w-3 h-3 text-emerald-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-emerald-300 truncate">{activeStation.name}</div>
            <div className="text-xs text-zinc-500">
              {activeStation.codec} · {activeStation.bitrate > 0 ? `${activeStation.bitrate}kbps` : 'live'}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </span>
            <button
              onClick={stopStation}
              className="ml-2 text-zinc-400 hover:text-red-400 transition-colors"
            >
              <Square className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {loading && (
          <div className="flex items-center justify-center h-32 gap-2 text-zinc-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Loading stations…</span>
          </div>
        )}
        {error && (
          <div className="px-4 py-4 text-sm text-zinc-500 text-center">{error}</div>
        )}
        {!loading && !error && stations.length === 0 && (
          <div className="px-4 py-4 text-sm text-zinc-500 text-center">
            No stations found for {city.country}.
          </div>
        )}
        {!loading &&
          stations.map((station) => {
            const isActive = activeStation?.stationuuid === station.stationuuid && playing
            return (
              <button
                key={station.stationuuid}
                onClick={() => (isActive ? stopStation() : playStation(station))}
                className={`w-full text-left px-4 py-3 border-b border-zinc-800/60 flex items-center gap-3 transition-colors ${
                  isActive ? 'bg-emerald-900/20' : 'hover:bg-zinc-800/40'
                }`}
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
                  {station.favicon ? (
                    <img
                      src={station.favicon}
                      alt=""
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                  ) : (
                    <Radio className="w-3 h-3 text-zinc-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-medium truncate ${isActive ? 'text-emerald-300' : 'text-zinc-300'}`}
                  >
                    {station.name}
                  </div>
                  <div className="text-xs text-zinc-600 truncate">
                    {[station.tags?.split(',')[0], station.codec, station.bitrate > 0 ? `${station.bitrate}k` : null]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    isActive ? 'bg-emerald-600' : 'bg-zinc-700 group-hover:bg-zinc-600'
                  }`}
                >
                  {isActive ? (
                    <Square className="w-2.5 h-2.5 text-white" />
                  ) : (
                    <Play className="w-2.5 h-2.5 text-zinc-400 ml-0.5" />
                  )}
                </div>
              </button>
            )
          })}
      </div>
    </div>
  )
}

function LiveCamView({ city }: { city: City }) {
  const [loaded, setLoaded] = useState(false)

  if (!city.camUrl) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full gap-3 bg-zinc-950 text-zinc-600">
        <Video className="w-10 h-10" />
        <p className="text-sm text-zinc-500">No public live cam available for {city.name}</p>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full bg-zinc-950">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 text-zinc-500 z-10">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Loading cam…</span>
        </div>
      )}
      <iframe
        key={city.id}
        src={city.camUrl}
        title={`${city.avenue}, ${city.name} — Live Cam`}
        className="w-full h-full border-0"
        onLoad={() => setLoaded(true)}
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  )
}

function CapitalMonitor() {
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0])
  const localTime = useLocalTime(selectedCity.timezone)

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-zinc-100 leading-none">Capital Monitor</h1>
            <p className="text-xs text-zinc-500 mt-0.5">Live avenues &amp; radio stations</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {CITIES.length} capitals online
          </span>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — city list */}
        <aside className="flex-shrink-0 w-64 border-r border-zinc-800 overflow-y-auto bg-zinc-900 hidden md:block">
          <div className="px-4 py-2.5 border-b border-zinc-800 sticky top-0 bg-zinc-900 z-10">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">World Capitals</p>
          </div>
          {CITIES.map((city) => (
            <CityCard
              key={city.id}
              city={city}
              selected={city.id === selectedCity.id}
              onClick={() => setSelectedCity(city)}
            />
          ))}
        </aside>

        {/* Content area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* City info bar */}
          <div className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selectedCity.flag}</span>
              <div>
                <h2 className="text-lg font-bold text-zinc-100 leading-none">
                  {selectedCity.name}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {selectedCity.avenue} · {selectedCity.country}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                <Clock className="w-3.5 h-3.5" />
                <span className="font-mono tabular-nums text-zinc-200">{localTime}</span>
                <span className="text-zinc-600">local</span>
              </div>
            </div>
          </div>

          {/* Mobile city tabs */}
          <div className="md:hidden flex-shrink-0 flex overflow-x-auto border-b border-zinc-800 bg-zinc-900 px-2 gap-1 py-2">
            {CITIES.map((city) => (
              <button
                key={city.id}
                onClick={() => setSelectedCity(city)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  city.id === selectedCity.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                <span>{city.flag}</span>
                <span>{city.name}</span>
              </button>
            ))}
          </div>

          {/* Avenue description */}
          <div className="flex-shrink-0 px-5 py-2.5 border-b border-zinc-800/50 bg-zinc-900/20">
            <p className="text-xs text-zinc-400">{selectedCity.description}</p>
          </div>

          {/* Map + Radio split */}
          <div className="flex-1 flex overflow-hidden">
            {/* Map */}
            <div className="flex-1 overflow-hidden">
              <LiveCamView city={selectedCity} />
            </div>

            {/* Radio panel */}
            <div className="flex-shrink-0 w-72 border-l border-zinc-800 flex flex-col bg-zinc-900 overflow-hidden">
              <RadioPlayer city={selectedCity} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
