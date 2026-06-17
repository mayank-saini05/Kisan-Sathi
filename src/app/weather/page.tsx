
"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  CloudSun, 
  Wind, 
  Droplets, 
  Sun, 
  CloudRain, 
  Cloud,
  Search,
  MapPin
} from "lucide-react"

const mockWeatherData = [
  { city: 'Hissar', temp: 24, humidity: 45, condition: 'Sunny', icon: Sun },
  { city: 'Bhopal', temp: 28, humidity: 60, condition: 'Partly Cloudy', icon: CloudSun },
  { city: 'Amritsar', temp: 22, humidity: 55, condition: 'Light Rain', icon: CloudRain },
  { city: 'Lucknow', temp: 30, humidity: 40, condition: 'Haze', icon: Cloud },
]

export default function WeatherPage() {
  const [search, setSearch] = React.useState('')
  const [selectedCity, setSelectedCity] = React.useState(mockWeatherData[0])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const found = mockWeatherData.find(w => w.city.toLowerCase().includes(search.toLowerCase()))
    if (found) setSelectedCity(found)
  }

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary font-headline flex items-center justify-center gap-3">
          <CloudSun className="w-10 h-10" />
          Agri-Weather Tracker
        </h1>
        <p className="text-muted-foreground text-lg">
          Get precise weather forecasts to time your irrigation, sowing, and harvesting perfectly.
        </p>
        
        <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto pt-4">
          <Input 
            placeholder="Search your city..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-full pl-6 border-primary/20"
          />
          <Button type="submit" className="rounded-full bg-primary hover:bg-primary/90">
            <Search className="w-4 h-4" />
          </Button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Main Weather Card */}
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-xl bg-gradient-to-br from-primary to-green-700 text-white">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white/80">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xl font-medium">{selectedCity.city}, India</span>
                </div>
                <div className="text-8xl font-bold tracking-tighter">
                  {selectedCity.temp}°<span className="text-4xl font-light">C</span>
                </div>
                <div className="text-2xl font-medium text-white/90">
                  {selectedCity.condition}
                </div>
              </div>
              <div className="flex-shrink-0">
                <selectedCity.icon className="w-32 h-32 md:w-48 md:h-48 text-white/20 animate-pulse" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/70">Humidity</div>
                  <div className="text-lg font-bold">{selectedCity.humidity}%</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/70">Wind</div>
                  <div className="text-lg font-bold">12 km/h</div>
                </div>
              </div>
              <div className="flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/70">UV Index</div>
                  <div className="text-lg font-bold">Moderate</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nearby Cities List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-primary font-headline px-1">Nearby Mandi Hubs</h3>
          {mockWeatherData.filter(w => w.city !== selectedCity.city).map((w, i) => (
            <Card key={i} className="hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => setSelectedCity(w)}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <w.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold">{w.city}</div>
                    <div className="text-xs text-muted-foreground">{w.condition}</div>
                  </div>
                </div>
                <div className="text-xl font-bold text-primary">{w.temp}°</div>
              </CardContent>
            </Card>
          ))}
          
          <Card className="bg-accent/10 border-accent/20">
            <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">Farmer Alert</span>
              <p className="text-sm text-muted-foreground">Expect light drizzle in Amritsar by 4 PM. Secure your harvested grain.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
