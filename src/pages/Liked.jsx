import Header from "../components/Home/Header";
import Card from "../components/Home/Card";
import { useLikeStore } from "../store";

export default function Liked() {
  const likedItems = useLikeStore((state) => state.likedItems);

  return (
    <div>
      <Header />
      <h1 className="text-[32px] font-bold m-[20px]">Հավանած հայտարարություններ</h1>
      {likedItems.length === 0 ? (
        <p className="m-[20px] text-gray-500">Դեռ ոչինչ չես հավանել</p>
      ) : (
        <div className="flex flex-wrap gap-[20px] px-[20px]">
          {likedItems.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}