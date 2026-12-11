import Card from "./S5-Card";
import { carsData } from "../../data/S7-cardsData";

export default function Section7() {
  return (
    <section className="flex flex-col justify-self-center mt-[60px]">
      <h2 className="text-[24px] font-bold mb-[15px] mt-[60px]">Տուն</h2>

      <div className="grid grid-cols-4 ">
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
