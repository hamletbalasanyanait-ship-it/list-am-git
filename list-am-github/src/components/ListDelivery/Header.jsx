import { Link } from "react-router-dom";


export default function Header() {
  return (
    <div>
        <header className="w-full h-30 flex items-center justify-around">
          <Link to="/">
                    <img className=" w-[150px] cursor-pointer" src="https://www.list.am/img/redesign/logo.svg" alt="" />

                </Link> 
                
        </header>
    </div>
  )
}
