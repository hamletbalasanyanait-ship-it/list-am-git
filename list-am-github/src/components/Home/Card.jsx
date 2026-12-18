
export default function Card({ img, price, title, subtitle }) {
  return (
    <div>
      <div className="flex flex-col mt-[30px] gap-[10px] p-[10px] w-[280px] h-[380px] ">
        <img className="rounded-[15px]" src={img} alt={title} />
        <p className="flex text-[24px] gap-[140px] items-center">
          <strong>{price}</strong>
        </p>
        <p className="text-[20px]">{title}</p>
        <p className="text-gray-500 text-[19px]">{subtitle}</p>
      </div>
    </div>
  );
}
