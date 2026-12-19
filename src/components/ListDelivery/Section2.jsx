import Card from "./Section2-for-cardsData"
export default function Section2() {
  return (
    <div>
        <div className=" flex items-center flex-col gap-[30px] bg-[url(https://www.list.am/img/redesign/delivery-home/panel-bg-trust.webp)] bg-no-repeat bg-cover p-[25px] flex-col w-[1520px] justify-self-center mt-[60px] rounded-[15px] h-[1000px]">
            <p className="text-[60px] text-white fond-bold">Նախ ստուգեք, հետո ընդունեք</p>
            <p className="text-white text-center">Բացեք ծանրոցը, մինչ առաքիչը սպասում է։ Ընդունեք <br /> պատվերը կամ վերադարձրեք այն առաքիչին։ Ձեր գումարը <br /> մնում է List-ում, մինչև ընդունեք պատվերը։</p>
             <Card />
            <p className="text-purple-700 text-[20px] mt-[250px]">Կարդալ վերադարձի քաղաքականությունը</p>
        </div>
    </div>
  )
}
