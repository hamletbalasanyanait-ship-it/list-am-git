

import { electronicsTop, electronicsRegular } from '../../data/electronics'

function ListingCard({ item, highlighted }) {
    return (
        <div className={`rounded-2xl p-2 transition hover:shadow-md ${highlighted ? 'bg-amber-50' : 'bg-white'}`}>
            <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />

                <div className="absolute bottom-2 left-2 flex flex-col items-start gap-1">
                    {item.badge && (
                        <span className="rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
                            {item.badge}
                        </span>
                    )}
                    {item.promo && (
                        <span className="rounded-md bg-yellow-400 px-2 py-1 text-xs font-medium text-gray-900">
                            🔥 {item.promo}
                        </span>
                    )}
                </div>
            </div>

            <div className="px-1 pb-1 pt-3">
                <p className="text-lg font-bold text-gray-900">{item.price}</p>
                <p className="mt-1 line-clamp-2 text-sm text-gray-800">{item.title}</p>
                {item.details && <p className="mt-1 text-xs text-gray-500">{item.details}</p>}
                <p className="text-xs text-gray-500">{item.location}</p>
            </div>
        </div>
    )
}

export default function Section2() {
    return (
        <div className="mx-auto mt-6 flex max-w-[1283px] gap-8 mt-[100px]">
            <div className="w-[280px] shrink-0">
                <p className="mb-3 text-base font-bold text-gray-900">Էլեկտրոնիկա</p>
                <div className="space-y-3 pl-3">
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Կահույք</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Ինտերիերի իրեր</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Սպասք և ապրանքներ խոհանոցի համար</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Ամանորյա ապրանքներ</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Կենցաղային ապրանքներ</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Ամեն ինչ այգու համար</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Բույսեր</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Այլ</p>

                </div>


            </div>
        </div>
    )
}