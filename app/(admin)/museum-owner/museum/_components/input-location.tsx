"use client"

import { useState, useEffect, useTransition } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Edit } from "iconsax-reactjs"
import { MapPickerMuseumRegister } from "@/app/(website)/(auth)/_components/map-picker-museum"
import { toast } from "sonner"
import { editLcationAction } from "@/action/locaton/update-location-action"

type LatLng = {
    lat: number;
    lng: number;
};

type LocationData = {
    address: string;
    coords: LatLng;
};

interface InputLocationProps {
    onLocationChange?: (location: LocationData) => void;
    initialValue?: LocationData;
    error?: string;
}

export function InputLocation({
    onLocationChange,
    initialValue,
    error
}: InputLocationProps) {
    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(
        initialValue || null
    );
    const [inputValue, setInputValue] = useState(initialValue?.address || "");
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    // Update local state when initialValue changes (for form restoration)
    useEffect(() => {
        if (initialValue) {
            setSelectedLocation(initialValue);
            setInputValue(initialValue.address);
        }
    }, [initialValue]);

    // Set initial values on component mount
    useEffect(() => {
        if (initialValue && !selectedLocation) {
            setSelectedLocation(initialValue);
            setInputValue(initialValue.address);
        }
    }, [initialValue, selectedLocation]);

    // Handle location selection from map
    const handleLocationSelect = (coords: LatLng, address?: string) => {
        const locationData: LocationData = {
            coords,
            address: address || `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}`
        };
        setSelectedLocation(locationData);
    };

    // Handle save button click with server action
    const handleSave = () => {
        if (!selectedLocation) {
            toast.error("Please select a location first");
            return;
        }

        startTransition(async () => {
            try {
                const result = await editLcationAction({
                    lat: selectedLocation.coords.lat,
                    lng: selectedLocation.coords.lng,
                    address: selectedLocation.address
                });

                if (result?.status === "OK") {
                    // Update local state
                    setInputValue(selectedLocation.address);
                    
                    // Notify parent component
                    onLocationChange?.(selectedLocation);
                    
                    // Close dialog
                    setIsOpen(false);
                    
                    // Show success message
                    toast.success(result.message);
                    
                    console.log('Location saved:', selectedLocation);
                } else {
                    toast.error(result?.error?.message);
                }
            } catch (error) {
                console.error('Error saving location:', error);
                toast.error("An unexpected error occurred");
            }
        });
    };

    // Handle cancel button click
    const handleCancel = () => {
        // Reset to current input value if cancelled
        if (selectedLocation && selectedLocation.address !== inputValue) {
            setSelectedLocation({
                ...selectedLocation,
                address: inputValue
            });
        }
        setIsOpen(false);
    };

    return (
        <div className="space-y-2">
            {/* Display current location if available */}
            {inputValue && (
                <div className="p-3 bg-grey-50 rounded-md">
                    <p className="text-p2 text-grey-700">
                        <strong>Current Location:</strong> {inputValue}
                    </p>
                    {selectedLocation && (
                        <p className="text-p3 text-grey-600 mt-1">
                            Coordinates: {selectedLocation.coords.lat.toFixed(6)}, {selectedLocation.coords.lng.toFixed(6)}
                        </p>
                    )}
                </div>
            )}
            
            {/* Error message */}
            {error && (
                <p className="text-p3 text-red-600">{error}</p>
            )}

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <div className="flex w-full justify-end">
                        <Button size={'sm'} className="px-3 font-normal" disabled={isPending}>
                            <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                            {isPending ? 'Updating...' : 'Edit'}
                        </Button>
                    </div>
                </DialogTrigger>
                <DialogContent
                    className="sm:max-w-2xl bg-white [&>button]:hidden"
                    onPointerDownOutside={(e) => e.preventDefault()}
                    onEscapeKeyDown={(e) => e.preventDefault()}
                >
                    <DialogHeader>
                        <DialogTitle className="text-grey-900 pb-3">Choose Museum Location</DialogTitle>
                    </DialogHeader>
                    
                    <MapPickerMuseumRegister
                        onLocationSelect={handleLocationSelect}
                        initialLocation={selectedLocation?.coords}
                    />
                    
                    {/* Display selected location info */}
                    {selectedLocation && (
                        <div className="p-3 bg-primary-50 rounded-md border border-primary-200">
                            <p className="text-p2 text-grey-800">
                                <strong>Selected:</strong> {selectedLocation.address}
                            </p>
                            <p className="text-p3 text-grey-600">
                                Lat: {selectedLocation.coords.lat.toFixed(6)}, Lng: {selectedLocation.coords.lng.toFixed(6)}
                            </p>
                        </div>
                    )}
                    
                    <DialogFooter className="space-x-3 mt-3">
                        <Button
                            size={"md"}
                            variant={"outline"}
                            onClick={handleCancel}
                            disabled={isPending}
                        >
                            Cancel
                        </Button>
                        <Button
                            size={"md"}
                            className="px-6"
                            onClick={handleSave}
                            disabled={!selectedLocation || isPending}
                        >
                            {isPending ? 'Saving...' : 'Save Location'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}