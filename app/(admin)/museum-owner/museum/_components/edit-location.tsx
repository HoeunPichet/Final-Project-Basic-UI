"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Edit } from "iconsax-reactjs"
import { useState } from "react"
import { InputLocationMuseumOwner } from "./input-location"

// Define the LocationData type
type LocationData = {
    address: string;
    coords: {
        lat: number;
        lng: number;
    };
};

interface EditLocationProps {
    onLocationUpdate?: (location: LocationData) => void;
    currentAddress?: string;
}

export function EditLocation({ onLocationUpdate, currentAddress }: EditLocationProps) {
    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    // Handle location change from InputLocationMuseumOwner
    const handleLocationChange = (location: LocationData) => {
        setSelectedLocation(location);
        console.log('Selected Location in Dialog:', location);
    };

    // Handle save button click
    const handleSave = () => {
        if (selectedLocation && onLocationUpdate) {
            onLocationUpdate(selectedLocation);
            setIsOpen(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size={'sm'} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-2xl bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-grey-900 pb-3">Edit Location</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                    {/* Display current address if available */}
                    {currentAddress && (
                        <div className="p-3 bg-gray-50 border rounded-md">
                            <p className="text-sm text-gray-700">
                                <strong>Current Address:</strong> {currentAddress}
                            </p>
                        </div>
                    )}
                    
                    {/* Display selected location info */}
                    {selectedLocation && (
                        <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                            <p className="text-sm text-green-800">
                                <strong>New Selected Location:</strong> {selectedLocation.address}
                            </p>
                            <p className="text-xs text-green-600">
                                Coordinates: {selectedLocation.coords.lat.toFixed(6)}, {selectedLocation.coords.lng.toFixed(6)}
                            </p>
                        </div>
                    )}
                    
                    {/* Location Input Component */}
                    <InputLocationMuseumOwner 
                        onLocationChange={handleLocationChange}
                        initialValue={selectedLocation || undefined}
                    />
                </div>
                                                         
                <DialogFooter className="space-x-3 mt-3">
                    <DialogClose asChild>
                        <Button size={"md"} variant={"outline"}>Cancel</Button>
                    </DialogClose>
                    <Button 
                        size={"md"} 
                        className="px-6"
                        onClick={handleSave}
                        disabled={!selectedLocation}
                    >
                        Save
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}