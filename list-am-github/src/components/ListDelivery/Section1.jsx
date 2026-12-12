import Card from "./Section1-for-cardsData";
export default function Section1() {
  return (
    <div>
      <div className="flex gap-[200px] justify-self-center mt-[50px]">
        <div className="flex flex-col gap-[35px] items-start w-[800px]">
          <p className="font-bold text-8xl">Պատվիրված՝ List-ից:</p>
          <p className="font-bold text-8xl text-purple-700 text-weig">
            Առաքված՝ մինչև ձեր դուռը
          </p>
          <p className="text-gray-400 text-[22px] mt-[20px]">
            Վճարեք ապահով, ընտրեք առաքման հարմար ժամային միջակայքը և ստուգեք
            ապրանքն առաքման պահին՝ նախքան այն ընդունելը։
          </p>
          <button className="cursor-pointer bg-purple-600 p-[20px] text-[20px] text-white rounded-[12px] mt-[20px] ">
            Տեսնել առաքումով ապրանքները
          </button>
        </div>

        <Card />
      </div>
    </div>
  );
}
