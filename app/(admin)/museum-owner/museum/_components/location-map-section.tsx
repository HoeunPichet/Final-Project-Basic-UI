// "use client"

// import { useState } from 'react';
// import Innercard from '@/components/feature/card/inner-card';
// import { InputLocationMuseumOwner } from './input-location';

// // Define the LocationData type
// type LocationData = {
//     address: string;
//     coords: {
//         lat: number;
//         lng: number;
//     };
// };

// interface LocationMapSectionProps {
//     initialAddress?: string;
// }

// export function LocationMapSection({ initialAddress }: LocationMapSectionProps) {
//     const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
//     const [mapSrc, setMapSrc] = useState<string>(
//         "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8046230935715!2d104.92657147452695!3d11.565859544137748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1747831834460!5m2!1sen!2skh"
//     );

//     // Handle location change from InputLocationMuseumOwner
//     const handleLocationChange = (location: LocationData) => {
//         setSelectedLocation(location);
        
//         // Generate new Google Maps embed URL with marker
//         // This URL format includes a marker at the specified coordinates
//         const newMapSrc = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${location.coords.lat},${location.coords.lng}&zoom=15&maptype=roadmap`;
        
//         // Alternative approach without API key (using the standard embed format with marker)
//         // This creates a marker by using the coordinates as a search query
//         const alternativeMapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d${location.coords.lng}!3d${location.coords.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${encodeURIComponent(location.address)}!5e0!3m2!1sen!2skh`;
        
//         // Another approach using Google Maps URL generator with marker
//         const markerMapSrc = `https://maps.google.com/maps?q=${location.coords.lat},${location.coords.lng}&hl=en&z=15&output=embed`;
        
//         setMapSrc(markerMapSrc);
        
//         console.log('Selected Location:', location);
//         console.log('Address:', location.address);
//         console.log('Coordinates:', location.coords);
        
//         // You can also make an API call here to save the location to your backend
//         // await saveLocationToServer(location);
//     };

//     // Function to generate map URL with custom marker
//     const generateMapWithMarker = (lat: number, lng: number, address: string) => {
//         // Method 1: Using coordinates with marker
//         return `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=15&output=embed`;
        
//         // Method 2: Using address with marker (alternative)
//         // return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&hl=en&z=15&output=embed`;
//     };

//     return (
//         <Innercard className="gap-5">
//             <h5 className="text-h5 text-grey-900">Museum Location</h5>
            
//             {/* Display selected location info */}
//             {selectedLocation && (
//                 <div className="p-3 bg-green-50 border border-green-200 rounded-md">
//                     <p className="text-sm text-green-800">
//                         <strong>Selected Location:</strong> {selectedLocation.address}
//                     </p>
//                     <p className="text-xs text-green-600">
//                         Coordinates: {selectedLocation.coords.lat.toFixed(6)}, {selectedLocation.coords.lng.toFixed(6)}
//                     </p>
//                 </div>
//             )}
            
//             <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
//                 <iframe 
//                     className="w-full h-full" 
//                     src={mapSrc}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     allowFullScreen
//                 />
//             </div>
//             <div className="flex w-full justify-end">
//                 <InputLocationMuseumOwner 
//                     onLocationChange={handleLocationChange}
//                     initialValue={selectedLocation || undefined}
//                 />
//             </div>
//         </Innercard>
//     );
// }