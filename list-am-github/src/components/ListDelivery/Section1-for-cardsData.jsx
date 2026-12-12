import Card from "./Section1-cardsData";
import { carsData } from "../../data/ListDelivery-Section1-cardsData.js";

export default function Section1() {
  return (
    <section className="flex flex-col justify-self-center mt-[0px] ">
      

      <div className="grid grid-cols-2 gap-[10px] ">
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