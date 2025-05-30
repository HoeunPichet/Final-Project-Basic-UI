import FavoriteMuseum from '@/components/feature/card/favorite-museum';
import React from 'react'

export default function DashboardPage() {
    // Mock data for favorite museums
    const mockFavoriteMuseums = [
        {
            id: 1,
            name: "National Museum",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1uqYiIGFs__Sy4eWEiUdkuyqKQIUMZ_h41Q&s",
            address: "Street 13, Sangkat Chey Chumneas, Khan Daun Penh",
            openHour: "Tue - Sun (9AM - 6PM)",
            isFavorite: true,
            email: "info@nmc.gov.kh"
        },
        {
            id: 2,
            name: "Royal Palace Museum",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWw6aiMqEkSeJ1OaINBT9hnItDqsOmp69bUA&s",
            address: "Sothearos Blvd, Phnom Penh, Cambodia",
            openHour: "Daily (8AM - 5PM)",
            isFavorite: true,
            email: "info@royalpalace.gov.kh"
        },
        {
            id: 3,
            name: "Tuol Sleng Genocide Museum",
            image: "https://www.cipdh.gob.ar/memorias-situadas/wp-content/uploads/2019/03/11958020455_dde0f72a1d_k-1.jpg",
            address: "Street 113, Phnom Penh, Cambodia",
            openHour: "Daily (8AM - 5PM)",
            isFavorite: false,
            email: "info@tuolslengmuseum.gov.kh"
        },
        {
            id: 4,
            name: "Cambodian Cultural Village",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb_lJDwSly1o8Tt6Hg7jrek28A7T_yC8MJ8aAa5gCH4o96rmz8E8_NlBy25_IzYmBIM6g&usqp=CAU",
            address: "Siem Reap, Cambodia",
            openHour: "Daily (8AM - 6PM)",
            isFavorite: true,
            email: "info@culturalvillage.com"
        },
        {
            id: 5,
            name: "Cambodian Cultural Village",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb_lJDwSly1o8Tt6Hg7jrek28A7T_yC8MJ8aAa5gCH4o96rmz8E8_NlBy25_IzYmBIM6g&usqp=CAU",
            address: "Siem Reap, Cambodia",
            openHour: "Daily (8AM - 6PM)",
            isFavorite: true,
            email: "info@culturalvillage.com"
        }
    ];
    return (
        <>
            <section className='bg-white'>
                <h1 className="text-s1 text-grey-900 border-b-1 border-b-grey-100 pb-5 mb-6">Booking History</h1>
                <FavoriteMuseum items={mockFavoriteMuseums} />
            </section>
        </>
    )
}
