import { Link } from "react-router-dom";




export default function Header() {
  return (
    <div>
        <header className="w-full h-17 bg-black flex justify-around items-center">
                <div className="flex gap-[30px] items-center">
                    <Link to="/sell">
                    <p className="text-white bg-gray-600 text-[18px] text-center p-[7px] rounded-full cursor-pointer">Ստեղծել Ձեր խանութը</p>
                    
                    </Link>
                    <p
                    
                        className="text-white text-[18px] text-center cursor-pointer"
                    >
                        Նույնականացումեր
                    </p>
                    <Link to="/delivery">
                    
                    <p className="text-white text-[18px] text-center cursor-pointer">List Առաքում</p>
                    </Link>
                    <p className="text-white text-[18px] text-center cursor-pointer">List Գովազդ </p>
                </div>

                <div className="flex gap-[30px] items-center">
                    <p className="text-white text-[18px] text-center cursor-pointer">Տեղեկանք</p>
                    <p className="text-white text-[18px] text-center cursor-pointer">Հետադարձ կապ</p>
                </div>

                <img className="w-[30px] h-[20px] cursor-pointer" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGeB8KTZLOyLPuDkmqZi3r80jUdHbfz_s7NWzfVKoFew&s=10" alt="" />
            </header>

            <div className="w-full h-30 flex items-center justify-around">
                <Link to="/">
                    <img className=" w-[150px] cursor-pointer" src="https://www.list.am/img/redesign/logo.svg" alt="" />
                
                </Link>
            <div className="flex items-center gap-[30px]">
                    
                    
                    <img src="https://www.list.am/img/redesign/icons/header/cart.svg" alt="" />
                    <p className="text-lg text-blue-500 border border-blue-500 rounded-full p-[12px] w-[100px] text-center cursor-pointer">Մուտք</p>
                    <p className="text-lg bg-blue-500 text-white p-[13px] rounded-full cursor-pointer">Տեղադրել հայտարարություն</p>
                </div>
            </div>
            </div>
  )
}
