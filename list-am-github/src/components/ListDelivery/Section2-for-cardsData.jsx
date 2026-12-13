import Card from "./Section2-cardsData";
import { carsData } from "../../data/ListDelivery-Section2-cardsData.js";

export default function Section1() {
  return (
    <section className="flex justify-self-center mt-[0px] ">
      

      <div className="flex gap-[30px]">
        {carsData.map((item) => (
          <Card 
            key={item.id}
            img={item.img}
            title={item.title}
            subtitle={item.subtitle}
          />
        ))}
      </div>
    </section>
  );
}