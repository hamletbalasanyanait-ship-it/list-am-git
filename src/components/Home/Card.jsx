import { useLikeStore } from "../../store";

export default function Card({ img, price, title, subtitle }) {
  const toggleLike = useLikeStore((state) => state.toggleLike);
  const liked = useLikeStore((state) =>
    state.likedItems.some((i) => i.title === title)
  );

  return (
    <div>
      <div className="flex flex-col mt-[30px] gap-[10px] p-[10px] w-[280px] h-[380px]">
        <img className="rounded-[15px]" src={img} alt={title} />
        <p className="flex text-[24px] gap-[140px] items-center">
          <strong>{price}</strong>
          <i
            onClick={() => toggleLike({ img, price, title, subtitle })}
            className={`fa-solid fa-heart cursor-pointer ${
              liked ? "text-red-500" : "text-gray-400"
            }`}
          ></i>
        </p>
        <p className="text-[20px]">{title}</p>
        <p className="text-gray-500 text-[19px]">{subtitle}</p>
      </div>
    </div>
  );
}