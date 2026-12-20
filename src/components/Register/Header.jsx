import { Link } from "react-router-dom";
import { useLikeStore } from "../../store";
export default function Header() {
const count = useLikeStore((state) => state.likedItems.length);
  return (
    <div>
      <header className="w-full h-17 bg-black flex justify-around items-center">
        <div className="flex gap-[30px] items-center">
          <Link to="/sell">
            <p className="text-white bg-gray-600 text-[18px] text-center p-[7px]   rounded-full cursor-pointer">
              Ստեղծել Ձեր խանութը
            </p>
          </Link>
          <p className="text-white text-[18px] text-center cursor-pointer">
            Նույնականացում
          </p>
          <Link to="/delivery">
            <p className="text-white text-[18px] text-center cursor-pointer">
              List Առաքում
            </p>
          </Link>
          <p className="text-white text-[18px] text-center cursor-pointer">
            List Գովազդ
          </p>
        </div>

        <div className="flex gap-[30px] items-center">
          <Link
            className="text-white text-[18px] text-center cursor-pointer"
            to="/help"
          >
            Տեղեկանք
          </Link>
          <Link to="/contactus">
          <p className="text-white text-[18px] text-center cursor-pointer">
            Հետադարձ կապ
          </p>
          </Link>
        </div>

        <img
          className="w-[30px] h-[20px] cursor-pointer"
          src="https://www.list.am/img/redesign/icons/flags/flag-arm.svg"
        />
      </header>

      <div className="w-full h-30 flex items-center justify-around">
        <Link to="/">
        <img
          className="w-[150px] cursor-pointer"
          src="https://www.list.am/img/redesign/logo.svg"
          alt=""
        />
        </Link>
        
      </div>
    </div>
  );
}