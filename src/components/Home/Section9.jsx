import Card from "./Card";
import { carsData } from "../../data/S9-cardsData";

export default function Section9() {
  return (
    <section className="flex flex-col justify-self-center mt-[60px]">
      <h2 className="text-[24px] font-bold mb-[15px] mt-[60px]">Բնակարանների երկարաժամկետ վարձակալություն</h2>

      <div className="grid grid-cols-5 mt-[15px]">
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
