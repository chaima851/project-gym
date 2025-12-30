// Geocoding service using Nominatim API (OpenStreetMap)
// Rate limit: 1 request per second

export interface GeocodingResult {
    lat: number
    lng: number
    displayName: string
    address: {
        city?: string
        state?: string
        country?: string
    }
}

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org'

// Cache to avoid repeated requests
const geocodeCache = new Map<string, GeocodingResult>()

// Rate limiting
let lastRequestTime = 0
const MIN_REQUEST_INTERVAL = 1000 // 1 second

async function waitForRateLimit() {
    const now = Date.now()
    const timeSinceLastRequest = now - lastRequestTime
    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
        await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest))
    }
    lastRequestTime = Date.now()
}

/**
 * Convert an address string to GPS coordinates
 * @param address - Full address string (e.g., "Rue Didouche Mourad, Alger, Algeria")
 * @returns GeocodingResult with lat, lng, and formatted address
 */
export async function geocodeAddress(address: string): Promise<GeocodingResult | null> {
    // Check cache first
    const cacheKey = address.toLowerCase().trim()
    if (geocodeCache.has(cacheKey)) {
        return geocodeCache.get(cacheKey)!
    }

    try {
        await waitForRateLimit()

        const params = new URLSearchParams({
            q: address,
            format: 'json',
            addressdetails: '1',
            limit: '1',
            countrycodes: 'dz', // Limit to Algeria
        })

        const response = await fetch(`${NOMINATIM_BASE_URL}/search?${params}`, {
            headers: {
                'User-Agent': 'DZ-Fit-App/1.0', // Required by Nominatim
            },
        })

        if (!response.ok) {
            throw new Error(`Geocoding failed: ${response.statusText}`)
        }

        const data = await response.json()

        if (!data || data.length === 0) {
            return null
        }

        const result: GeocodingResult = {
            lat: parseFloat(data[0].lat),
            lng: parseFloat(data[0].lon),
            displayName: data[0].display_name,
            address: {
                city: data[0].address?.city || data[0].address?.town || data[0].address?.village,
                state: data[0].address?.state,
                country: data[0].address?.country,
            },
        }

        // Cache the result
        geocodeCache.set(cacheKey, result)

        return result
    } catch (error) {
        console.error('Geocoding error:', error)
        return null
    }
}

/**
 * Convert GPS coordinates to an address (reverse geocoding)
 * @param lat - Latitude
 * @param lng - Longitude
 * @returns Address string
 */
export async function reverseGeocode(lat: number, lng: number): Promise<string | null> {
    try {
        await waitForRateLimit()

        const params = new URLSearchParams({
            lat: lat.toString(),
            lon: lng.toString(),
            format: 'json',
            addressdetails: '1',
        })

        const response = await fetch(`${NOMINATIM_BASE_URL}/reverse?${params}`, {
            headers: {
                'User-Agent': 'DZ-Fit-App/1.0',
            },
        })

        if (!response.ok) {
            throw new Error(`Reverse geocoding failed: ${response.statusText}`)
        }

        const data = await response.json()

        if (!data || data.error) {
            return null
        }

        return data.display_name
    } catch (error) {
        console.error('Reverse geocoding error:', error)
        return null
    }
}

/**
 * Validate if coordinates are within Algeria bounds
 */
export function isInAlgeria(lat: number, lng: number): boolean {
    // Algeria approximate bounds
    const ALGERIA_BOUNDS = {
        north: 37.1,
        south: 18.9,
        west: -8.7,
        east: 12.0,
    }

    return (
        lat >= ALGERIA_BOUNDS.south &&
        lat <= ALGERIA_BOUNDS.north &&
        lng >= ALGERIA_BOUNDS.west &&
        lng <= ALGERIA_BOUNDS.east
    )
}
