export default function Card({ img, price, title, subtitle }) {
  return (
    <div>
      <div className="flex flex-col mt-[30px] gap-[1px] p-[15px] w-[250px] border border-gray-200 rounded-[12px]">
        <img className="rounded-[15px]" src={img} alt={title} />
        <p className="text-[24px]">
          <strong>{price}</strong>
        </p>
        <p className="text-[20px]">{title}</p>
        <p className="text-purple-700 text-[19px] rounded-[12px] bg-purple-300 p-[10px] text-center">{subtitle}</p>
      </div>
    </div>
  );
}
