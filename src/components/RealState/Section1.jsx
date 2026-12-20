
export default function Section1() {
    return (
        <div>
            <section className="mx-auto mt-3 max-w-[1283px] rounded-2xl bg-white px-8 py-8 shadow-sm">
                <h2 className="mb-6 text-3xl font-bold text-gray-900">Գտեք Ձեր տունը</h2>

                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 p-2">
                    <button className="flex items-center gap-2 rounded-lg px-5 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50">
                        Գնել <span className="text-xs">▾</span>
                    </button>
                    <span className="hidden h-7 w-px bg-gray-200 md:block"></span>
                    <button className="flex items-center gap-2 rounded-lg px-5 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50">
                        Բնակարաններ <span className="text-xs">▾</span>
                    </button>
                    <span className="hidden h-7 w-px bg-gray-200 md:block"></span>
                    <button className="flex items-center gap-2 rounded-lg px-5 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50">
                        Սենյակներ <span className="text-xs">▾</span>
                    </button>
                    <span className="hidden h-7 w-px bg-gray-200 md:block"></span>
                    <button className="flex items-center gap-2 rounded-lg px-5 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50">
                        Գին <span className="text-xs">▾</span>
                    </button>
                    <span className="hidden h-7 w-px bg-gray-200 md:block"></span>
                    <button className="flex items-center gap-2 rounded-lg px-5 py-3.5 text-base font-medium text-gray-800 hover:bg-gray-50">
                        Հայաստան <span className="text-xs">▾</span>
                    </button>

                    <div className="ml-auto flex items-center gap-2">
                        <button className="rounded-lg bg-gray-100 p-3.5 text-lg hover:bg-gray-200" aria-label="Քարտեզ">
                            🗺
                        </button>
                        <button className="rounded-lg bg-blue-50 px-6 py-3.5 text-base font-semibold text-blue-600 hover:bg-blue-100">
                            Ցուցադրել 22 000+
                        </button>
                    </div>
                </div>

                <p className="mb-4 mt-8 text-base text-gray-500">Ընտրեք գործարքի տեսակը</p>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    <a href="#" className="group text-center">
                        <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gray-100 transition group-hover:bg-gray-200">
                            <img src="https://category-assets.list.am/category-illustrations/62/tile-def7c3ddb4e8b8ff.webp" alt="Վաճառք" className="h-32 w-auto object-contain" />
                        </div>
                        <span className="mt-3 block text-base font-medium text-gray-800">Վաճառք</span>
                    </a>

                    <a href="#" className="group text-center">
                        <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gray-100 transition group-hover:bg-gray-200">
                            <img src="https://category-assets.list.am/category-illustrations/63/tile-e09a9c9632a0ee2e.webp" alt="Երկարաժամկետ" className="h-32 w-auto object-contain" />
                        </div>
                        <span className="mt-3 block text-base font-medium text-gray-800">Երկարաժամկետ</span>
                    </a>

                    <a href="#" className="group text-center">
                        <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gray-100 transition group-hover:bg-gray-200">
                            <img src="https://category-assets.list.am/category-illustrations/222/tile-3162f58d4c275690.webp" alt="Օրավարձով" className="h-32 w-auto object-contain" />
                        </div>
                        <span className="mt-3 block text-base font-medium text-gray-800">Օրավարձով</span>
                    </a>

                    <a href="#" className="group text-center">
                        <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gray-100 transition group-hover:bg-gray-200">
                            <img src="https://category-assets.list.am/category-illustrations/269/tile-991e1109e2f92330.webp" alt="Նորակառույց" className="h-32 w-auto object-contain" />
                        </div>
                        <span className="mt-3 block text-base font-medium text-gray-800">Նորակառույց</span>
                    </a>

                    <a href="#" className="group text-center">
                        <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gray-100 transition group-hover:bg-gray-200">
                            <img src="https://category-assets.list.am/category-illustrations/1453/tile-e147b6fe75aab2e4.webp" alt="Արտերկրում" className="h-32 w-auto object-contain" />
                        </div>
                        <span className="mt-3 block text-base font-medium text-gray-800">Արտերկրում</span>
                    </a>
                </div>
            </section>
        </div>
    );
}