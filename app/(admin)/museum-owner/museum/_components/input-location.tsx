"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Gps } from "iconsax-reactjs"

// Define the LocationData type
type LocationData = {
    address: string;
    coords: {
        lat: number;
        lng: number;
    };
};

interface InputLocationMuseumOwnerProps {
    onLocationChange?: (location: LocationData) => void;
    initialValue?: LocationData;
    className?: string;
}

export function InputLocationMuseumOwner({ 
    onLocationChange, 
    initialValue,
    className = "" 
}: InputLocationMuseumOwnerProps) {
    const [address, setAddress] = useState(initialValue?.address || "");
    const [isSearching, setIsSearching] = useState(false);

    // Handle location search
    const handleSearch = async () => {
        if (!address.trim()) return;
        
        setIsSearching(true);
        try {
            // Simulate geocoding - in a real app, you'd use Google Geocoding API
            // or another geocoding service
            const simulatedLocation: LocationData = {
                address: address,
                coords: {
                    // Base coordinates for Cambodia with some random variation
                    lat: 11.565859544137748 + (Math.random() - 0.5) * 0.1,
                    lng: 104.92657147452695 + (Math.random() - 0.5) * 0.1
                }
            };
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            if (onLocationChange) {
                onLocationChange(simulatedLocation);
            }
            
            console.log('Location found:', simulatedLocation);
        } catch (error) {
            console.error('Error searching location:', error);
        } finally {
            setIsSearching(false);
        }
    };

    // Handle enter key press
    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // Get current location using browser geolocation
    const handleGetCurrentLocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by this browser.');
            return;
        }

        setIsSearching(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const location: LocationData = {
                    address: address || `Location: ${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`,
                    coords: {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }
                };
                
                if (onLocationChange) {
                    onLocationChange(location);
                }
                
                setAddress(location.address);
                setIsSearching(false);
                console.log('Current location:', location);
            },
            (error) => {
                console.error('Error getting location:', error);
                alert('Unable to get your current location. Please try entering an address manually.');
                setIsSearching(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    };

    return (
        <div className={`space-y-3 ${className}`}>
            <div className="flex gap-2">
                <Input
                    type="text"
                    placeholder="Enter museum address..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                    disabled={isSearching}
                />
                <Button
                    onClick={handleSearch}
                    disabled={isSearching || !address.trim()}
                    variant="outline"
                    size="sm"
                    className="px-3"
                >
                    <Gps size={14} className="mr-1" />
                    {isSearching ? 'Searching...' : 'Search'}
                </Button>
            </div>
            
            <div className="flex justify-center">
                <Button
                    onClick={handleGetCurrentLocation}
                    disabled={isSearching}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                >
                    <Gps size={12} className="mr-1" />
                    Use Current Location
                </Button>
            </div>
            
            {initialValue && (
                <div className="text-xs text-grey-600">
                    <p>Current: {initialValue.address}</p>
                    <p>Coords: {initialValue.coords.lat.toFixed(6)}, {initialValue.coords.lng.toFixed(6)}</p>
                </div>
            )}
        </div>
    );
}