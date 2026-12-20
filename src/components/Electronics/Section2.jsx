import React from 'react'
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
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Հեռախոսներ և պլանշետներ</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Համակարգիչներ և նոթբուքեր</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Խաղեր և խաղային համակարգեր</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Անվտանգություն և խելացի տուն</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">TV և վիդեո</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Ֆոտո և վիդեոտեխնիկա</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Աուդիո</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Դրոններ և կվադրոկոպտերներ</p>
                    <p className="cursor-pointer text-base text-gray-800 hover:text-blue-600">Այլ</p>
                </div>

                <p className="mb-3 mt-10 text-base font-bold text-gray-900">Տարածաշրջան</p>
                <div className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-gray-100 px-4 py-3.5">
                    <p className="text-sm text-gray-400">Ընտրել</p>
                    <p className="text-xs text-gray-600">▾</p>
                </div>

                <p className="mb-3 mt-10 text-lg font-bold text-gray-900">Գին</p>
                <div className="flex gap-2">
                    <input placeholder="սկսած" className="w-1/2 rounded-xl bg-gray-100 px-4 py-3.5 text-sm outline-none" />
                    <input placeholder="մինչև" className="w-1/2 rounded-xl bg-gray-100 px-4 py-3.5 text-sm outline-none" />
                </div>

                <div className="mt-4 flex gap-2">
                    <div className="cursor-pointer rounded-full border border-blue-500 bg-blue-50 px-4 py-2">
                        <p className="text-sm text-blue-600">֏ (AMD)</p>
                    </div>
                    <div className="cursor-pointer rounded-full bg-gray-100 px-4 py-2">
                        <p className="text-sm text-gray-800">$ (USD)</p>
                    </div>
                </div>

                <div className="mt-6 flex items-start gap-3">
                    <div className="mt-1 h-4 w-8 shrink-0 cursor-pointer rounded-full bg-gray-200">
                        <div className="h-4 w-4 rounded-full bg-white shadow"></div>
                    </div>
                    <p className="text-base text-gray-800">Միայն չդիտված հայտարարություններ</p>
                </div>
            </div>

            <div className="min-w-0 flex-1">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5">
                        <p className="text-sm font-medium text-gray-800">⇅ Ըստ նախնականի ▾</p>
                    </div>
                    <div className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5">
                        <p className="text-sm font-medium text-gray-800">Պահպանել որոնումը ♡</p>
                    </div>
                </div>

                <p className="mb-3 text-lg font-bold text-gray-900">Թոփ հայտարարություններ</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {electronicsTop.map((item) => (
                        <ListingCard key={item.id} item={item} highlighted />
                    ))}
                </div>

                <div className="my-8 flex h-40 flex-col justify-center rounded-2xl bg-purple-500 px-10 text-white">
                    <p className="text-3xl font-bold">Գնեք առաքումով List-ում</p>
                    <p className="mt-2 text-lg">Արագ | Անվճար | Ապահով</p>
                </div>

                <p className="mb-3 text-lg font-bold text-gray-900">Սովորական հայտարարություններ</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {electronicsRegular.map((item) => (
                        <ListingCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}