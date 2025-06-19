"use client"

import { useState } from 'react';
import Innercard from '@/components/feature/card/inner-card';
import { EditLocation } from './edit-location';

// Define the LocationData type
type LocationData = {
    address: string;
    coords: {
        lat: number;
        lng: number;
    };
};

interface LocationMapWithEditProps {
    initialAddress?: string;
}

export function LocationMapWithEdit({ initialAddress }: LocationMapWithEditProps) {
    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
    const [mapSrc, setMapSrc] = useState<string>(
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8046230935715!2d104.92657147452695!3d11.565859544137748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1747831834460!5m2!1sen!2skh"
    );

    // Handle location update from EditLocation component
    const handleLocationUpdate = (location: LocationData) => {
        setSelectedLocation(location);
        
        // Generate new Google Maps embed URL with marker
        const newMapSrc = `https://maps.google.com/maps?q=${location.coords.lat},${location.coords.lng}&hl=en&z=15&output=embed`;
        setMapSrc(newMapSrc);
        
        console.log('Location updated on main page:', location);
        
        // Here you can also make an API call to save the location to your backend
        // await saveLocationToServer(location);
    };

    return (
        <Innercard className="gap-5">
            <h5 className="text-h5 text-grey-900">Museum Location</h5>
            
            {/* Display selected location info */}
            {selectedLocation && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm text-green-800">
                        <strong>Updated Location:</strong> {selectedLocation.address}
                    </p>
                    <p className="text-xs text-green-600">
                        Coordinates: {selectedLocation.coords.lat.toFixed(6)}, {selectedLocation.coords.lng.toFixed(6)}
                    </p>
                </div>
            )}
            
            <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                <iframe 
                    className="w-full h-full" 
                    src={mapSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
            <div className="flex w-full justify-end">
                <EditLocation 
                    onLocationUpdate={handleLocationUpdate}
                    currentAddress={initialAddress}
                />
            </div>
        </Innercard>
    );
}