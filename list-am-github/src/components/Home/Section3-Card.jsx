export default function Card({ img, price, title }) {
  return (
    <div>
      <div className="flex flex-col mt-[30px] gap-[10px] p-[10px] w-[260px] h-[380px] ">
        <img className="rounded-[15px] " src={img} alt={title} />
        <p className="text-[24px] text-white">
          <strong>{price}</strong>
          
        </p>
        <p className="text-[20px] text-white">{title}</p>
        
      </div>
    </div>
  );
}
