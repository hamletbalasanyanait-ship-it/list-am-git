import { Link } from "react-router-dom";
export default function Section1() {
  return (
    <div>
        <div className="flex justify-center flex-col items-center">
                <div className="flex gap-[30px] justify-center items-center w-full ">
                    <p className="text-center text-blue-600 text-[20px] p-[20px] bg-blue-100 rounded-[15px]">Բաժիններ</p>
                    <div className=" flex gap-[30px] bg-gray-100 p-[20px] rounded-[15px] " >
                        <img src="https://www.list.am/img/redesign/icons/header/search-20-muted.svg" alt="" />
                        <input className="text-gray-700 text-lg text-start w-[1000px]" type="text" placeholder="Որոնում" />
                        <img className="w-[30px] cursor-pointer" src="https://www.list.am/img/redesign/icons/image-search.svg" alt="" />
                    </div>
                </div>


                <div className="flex justify-center items-center gap-[20px] mt-[20px]" >
                    <Link to="/realstate">
                    <div className="120px bg-gray-100 w-[250px]  p-[10px] flex rounded-[15px] flex-col h-[215px] cursor-pointer"  >
                        <p className="text-lg">Անշարժ գույք</p>
                        <img className="w-[140px] ml-[90px] mt-[35px] " src="https://category-assets.list.am/category-illustrations/54/home_web-a3bef04a5291b557.png" alt="" />
                    </div>
                    </Link>
                   
                    <Link to="/services">
                        <div className="120px bg-gray-100 w-[250px]  p-[10px] flex rounded-[15px] flex-col h-[215px] cursor-pointer"  >
                        <p className="text-lg">Ծառայություներ</p>
                        <img className="w-[140px]  ml-[90px] mt-[60px]" src="https://www.list.am/img/redesign/home/tiles/new-year/services.webp" alt="" />
                    </div>
                    
                    </Link>
                    
                    <Link to="/garden">
                        <div className="120px bg-gray-100 w-[250px]  p-[10px] flex rounded-[15px] flex-col h-[215px] cursor-pointer"  >
                        <p className="text-lg">Տուն <br /> և  այգի</p>
                        <img className="w-[140px] ml-[90px] mt-[35px]" src="https://www.list.am/img/redesign/home/tiles/new-year/home-and-garden.webp" alt="" />
                    </div>
                    </Link>

                    <Link to="/electronics">
                    <div className="120px bg-gray-100 w-[250px]  p-[10px] flex rounded-[15px] flex-col h-[215px] cursor-pointer"  >
                        <p className="text-lg">Էլեկտրոնիկա</p>
                        <img className="w-[140px] ml-[90px] mt-[60px]" src="https://www.list.am/img/redesign/home/tiles/electronics-a.webp" alt="" />
                    </div> 
                    </Link>
                    <Link to="/construction">
                    <div className="120px bg-gray-100 w-[250px]  p-[10px] flex rounded-[15px] flex-col h-[215px] cursor-pointer"  >
                        <p className="text-lg">Վերանորոգում և շինարարություն</p>
                        <img className="w-[140px] ml-[90px] mt-[35px]" src="https://www.list.am/img/redesign/home/tiles/renovation-and-construction.webp" alt="" />
                    </div>
                    </Link>

                </div>
            </div>
    </div>
  )
}
