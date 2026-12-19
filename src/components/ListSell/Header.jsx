import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div>
            <div className="w-full h-30 flex items-center justify-around">
                <Link to="/">
                <img className=" w-[150px] cursor-pointer" src="https://www.list.am/img/redesign/logo.svg" alt="" />
                
                </Link>
                <img className="w-[30px] h-[20px] cursor-pointer" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGeB8KTZLOyLPuDkmqZi3r80jUdHbfz_s7NWzfVKoFew&s=10" alt="" />
            
            </div>
        </div>
    )
}
