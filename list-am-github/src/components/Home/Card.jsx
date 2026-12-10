export default function Card({ img, price, title, subtitle }) {
  return (
    <div>
      <div className="flex flex-col mt-[0px] gap-[10px] p-[30px] w-[300px] h-[340px]">
        <img className="rounded-[15px]" src={img} alt={title} />
        <p className="text-[24px]">
          <strong>{price}</strong>
        </p>
        <p className="text-[20px]">{title}</p>
        <p className="text-gray-500 text-[19px]">{subtitle}</p>
      </div>
    </div>
  );
}
