import Card from "./Section3-Card";
import { carsData } from "../../data/Section3-cardsData";

export default function Section4() {
  return (
    <section className="flex gap-[20px]  bg-[url(https://www.list.am/img/redesign/delivery-home/panel-bg-trust.webp)] bg-no-repeat bg-cover p-[25px] flex-col w-[1420px] justify-self-center mt-[60px] rounded-[15px]">
      <h2 className="text-[26px] font-bold  text-white">Գնել առաքումեվ</h2>
        <p className="text-[20px]  text-white">List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռ։</p>
      <div className="flex gap-[20px]">
        {carsData.map((item) => (
          <Card
            key={item.id}
            img={item.img}
            price={item.price}
            title={item.title}
            
          />
        ))}
      </div>
    </section>
  );
}
