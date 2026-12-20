import React from 'react'
import { regularListings } from '../../data/database'

function ListingCard({ item }) {
    return (
        <div className="block rounded-2xl bg-white p-2 transition hover:shadow-md">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                {item.badge && (
                    <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
                        {item.badge}
                    </span>
                )}
            </div>

            <div className="px-1 pb-1 pt-3">
                <p className="text-lg font-bold text-gray-900">{item.price}</p>
                <h3 className="mt-1 line-clamp-2 text-sm text-gray-800">{item.title}</h3>
                <p className="mt-2 text-xs text-gray-500">{item.details}</p>
                <p className="text-xs text-gray-500">{item.location}</p>
            </div>
        </div>
    )
}

export default function Section2() {
    return (
        <section className="mx-auto mt-12 max-w-[1283px]">
            <h2 className="mb-4 text-xl font-bold text-gray-900">{regularListings.title}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {regularListings.items.map((item) => (
                    <ListingCard key={item.id} item={item} />
                ))}
            </div>
        </section>
    )
}