import { deliveryS4 } from "../../data/Delivery-S4-database";

export default function Section4() {
  return (
    <section className="max-w-[1152px] mx-auto px-[16px] py-[64px]">
      <h1 className="text-[36px] md:text-[48px] font-bold text-center mb-[48px]">{deliveryS4.title}</h1>
      <div className="border-[1px] border-gray-100 rounded-[32px] overflow-hidden">
        <div className="grid grid-cols-[29fr_32fr_39fr] text-[20px] font-bold">
          <div></div>
          <div className="px-[24px] py-[28px]">{deliveryS4.withoutTitle}</div>
          <div className="px-[32px] py-[28px] text-purple-700 bg-purple-50">{deliveryS4.withTitle}</div>
        </div>
        {deliveryS4.rows.map((row) => (
          <div key={row.id} className="grid grid-cols-[29fr_32fr_39fr] border-t-[1px] border-gray-100">
            <div className="pl-[36px] pr-[16px] py-[32px] flex items-center gap-[16px] font-bold"><img src={row.icon} className="w-[56px] h-[56px] object-contain" alt="" />{row.title}</div>
            <div className="px-[24px] py-[32px] flex items-center gap-[16px] text-gray-600"><span className="w-[20px] h-[20px] rounded-full bg-gray-400 flex items-center justify-center shrink-0"><img src={deliveryS4.noIcon} className="w-[12px] h-[12px] brightness-0 invert" alt="" /></span>{row.without}</div>
            <div className="px-[32px] py-[32px] flex items-center gap-[16px] bg-purple-50"><span className="w-[20px] h-[20px] rounded-full bg-purple-600 flex items-center justify-center shrink-0"><img src={deliveryS4.yesIcon} className="w-[12px] h-[12px]" alt="" /></span>{row.with}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-[48px]">
        <button className="bg-purple-700 hover:bg-purple-800 text-white text-[16px] font-semibold px-[40px] py-[20px] rounded-[12px] transition">{deliveryS4.button}</button>
      </div>
    </section>
  );
}