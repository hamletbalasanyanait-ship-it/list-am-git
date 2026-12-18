
export default function Section1() {
  return (
    <div>
        <div className="flex items-center flex-col gap-[30px] bg-[url(https://www.list.am/img/redesign/delivery-home/panel-bg-trust.webp)] bg-no-repeat bg-cover p-[60px] flex-col w-[1520px] justify-self-center mt-[60px] rounded-[15px] ">
            <p className="text-8xl text-white font-bold flex flex-col text-center mt-[50px]">Ձեր հաջորդ գնորդն <span className="text-[#7338da]">արդեն այստեղ է։</span></p>
            <p className="text-[22px] text-white text-center">Գնորդները պատվիրում և վճարում են List-ում: Առաքիչը ձեզանից վերցնում է ծանրոցը, իսկ գումարը <br /> փոխանցվում է ձեր բանկային հաշվին։</p>
            <button className="bg-[#7338da] p-[20px] rounded-[12px] text-white text-[20px] font-bold">Սկսել վաճառել</button>
            <div className="flex gap-[50px] justify-center items-center mt-[50px]">
                <img className="w-[300px]" src="https://www.list.am/img/redesign/delivery-home/hero-sell-order-am.webp" alt="" />
                <img className="w-[80px]" src="https://www.list.am/img/redesign/delivery-home/hero-sell-arrow.webp" alt="" />
                <img className="w-[224px]" src="https://www.list.am/img/redesign/delivery-home/hero-sell-pickup-am.webp" alt="" />
                <img className="w-[80px]" src="https://www.list.am/img/redesign/delivery-home/hero-sell-arrow.webp" alt="" />
                <img className="w-[300px]" src="https://www.list.am/img/redesign/delivery-home/hero-sell-payment-am.webp" alt="" />
            </div>
        </div>
    </div>
  )
}
