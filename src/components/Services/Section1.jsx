
export default function Section1() {
  return (
    <div>
            <div className="flex flex-col gap-[10px] items-center">
                <p className="text-gray-400"> <span className="hover:text-blue-500">Գլխավոր</span> - <span className="hover:text-blue-500">Ծառայություններ</span></p>
                <p className="font-bold text-[48px]">Ծառայություններ</p>
                <div className="flex gap-[15px] items-center justify-center mt-[40px]">
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px]">
                        <img src="https://www.list.am/img/service-request-prototype/request-service-tile-search.webp" alt="" className="w-[100px]" />
                        <p className="text-center">Հեռախոսներ <br /> և պլանշետներ</p>
                    </div>
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px]">
                        <img src="https://category-assets.list.am/category-illustrations/113/tile-b5912ba58e03461d.webp" alt="" className="w-[100px]" />
                        <p className="text-center">Համակարգիչներ և նոթբուքեր</p>
                    </div>
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px]">
                        <img src="https://category-assets.list.am/category-illustrations/104/tile-9d404f18a723efe2.webp" alt="" className="w-[100px]" />
                        <p className="text-center">Խաղեր և խաղային համակարգեր</p>
                    </div>
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px]">
                        <img src="https://category-assets.list.am/category-illustrations/1374/tile-2a69dbcb52f73a9f.webp" alt="" className="w-[100px]" />
                        <p className="text-center">Անվտանգություն և խելացի տուն</p>
                    </div>
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px] h-[173px]">
                        <img src="https://category-assets.list.am/category-illustrations/111/tile-a2b7dd0fcc716686.webp" alt="" className="w-[100px]" />
                        <p className="text-center">TV և վիդեո</p>
                    </div>
                    <div className="flex flex-col gap-[5px] bg-gray-100 justify-center items-center p-[10px] rounded-[12px] w-[240px]  h-[173px]">
                        <img src="https://category-assets.list.am/category-illustrations/168/tile-6a9c1673950920c8.webp" alt="" className="w-[100px]" />
                        <p className="text-center">Ֆոտո և վիդեոտեխնիկա</p>
                    </div>
                </div>
            </div>
        </div>  
  )
}
