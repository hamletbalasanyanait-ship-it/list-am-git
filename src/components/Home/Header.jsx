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
          <Link to="/register">
            <p className="text-white text-[18px] text-center cursor-pointer">
            Նույնականացում
            </p>
          </Link>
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
        <div className="flex items-center gap-[30px]">
          <div className="relative">
            <Link to="/liked" className="relative">
              <i className="fa-solid fa-heart text-red-600 text-[30px]"></i>
              {count > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-600 text-white text-[12px] rounded-full px-[6px]">
                  +{count}
                </span>
              )}
            </Link>
          </div>
          <img
            src="https://www.list.am/img/redesign/icons/header/cart.svg"
            alt=""
          />
          <p className="text-lg text-blue-500 border border-blue-500 rounded-full p-[12px] w-[100px] text-center cursor-pointer">
            Մուտք
          </p>
          <p className="text-lg bg-blue-500 text-white p-[13px] rounded-full cursor-pointer">
            Տեղադրել հայտարարություն
          </p>
        </div>
      </div>
    </div>
  );
}