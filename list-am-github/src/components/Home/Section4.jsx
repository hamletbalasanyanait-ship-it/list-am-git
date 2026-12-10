import Card from "./Card";
import { carsData } from "../../data/cardsData";

export default function Section4() {
  return (
    <section className="flex flex-col justify-self-center mt-[60px]">
      <h2 className="text-[24px] font-bold mb-[15px]">Ավտոմեքենաներ</h2>

      <div className="grid grid-cols-5 ">
        {carsData.map((item) => (
          <Card
            key={item.id}
            img={item.img}
            price={item.price}
            title={item.title}
            subtitle={item.subtitle}
          />
        ))}
      </div>
    </section>
  );
}
