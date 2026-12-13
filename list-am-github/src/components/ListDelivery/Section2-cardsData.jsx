export default function Card({ img, title, subtitle }) {
  return (
    <div>
      <div className="flex flex-col mt-[5px] gap-[1px] p-[15px] w-[400px] h-[300px]">
        <img className="rounded-[15px]" src={img} alt={title} />
        
        <p className="text-[20px] font-bold text-center text-white">{title}</p>
        <p className="text-white text-[19px] rounded-[12px]  p-[10px] text-center">{subtitle}</p>
      </div>
    </div>
  );
}
