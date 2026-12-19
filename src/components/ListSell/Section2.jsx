import { Cards } from "./Section2-Card";

export default function Section2() {
  return (
    <div>
      <div className="flex flex-col gap-[30px] justify-center items-center mt-[200px]">
        <div className="flex flex-col gap-[10px] items-center justify-center">
          <p className="font-bold text-7xl">Ինչպես վաճառել առաքումով</p>
          <p className="text-gray-500 text-[24px]">Հինգ քայլ՝ դիմումից մինչև փոխանցում։</p>
        </div>

        <div className="flex flex-col gap-[24px] w-full max-w-[1200px]">
          {Cards.map((card) => (
            <div
              key={card.id}
              className="flex justify-between items-center border border-gray-200 rounded-[32px] px-[50px] py-[48px]"
            >
              <div className="flex flex-col gap-[16px] max-w-[600px]">
                <span className="text-[56px] font-bold text-purple-600">{card.number}</span>
                <h3 className="text-[32px] font-bold">{card.title}</h3>
                <p className="text-gray-500 text-[18px]">{card.text}</p>
              </div>
              <img src={card.image} alt={card.title} className="w-[340px] max-w-[40%]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}