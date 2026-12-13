
export default function Section3() {
    return (
        <div>
            <div className="flex justify-center gap-[300px] mt-[200px] items-center">
                <div className="flex flex-col w-[820px] gap-[30px]">
                    <p className="font-bold text-8xl mb-[40px]">Ինչպես <br /> գնել առաքումով</p>
                    <div className="bg-purple-600 text-white text-[24px] p-[17px] rounded-[12px] w-[700px]">
                        <p className=" text-white text-[24px]  "><span className="text-yellow-500 font-bold mr-[10px]">1</span><strong>Գտեք ապրանքը</strong></p>
                        <p className="text-gray-300 text-[18px] ml-[30px]">Եթե հայտարարության մեջ տեսնում եք «Գնել հիմա» կամ «Ավելացնել  զամբյուղ» կոճակը, ապրանքը կարող եք պատվիրել առաքմամբ։ </p>
                    </div>
                    <p className="font-bold text-[30px] ml-[10px] cursor-pointer">2 Ձևակերպեք պատվերը</p>
                    <p className="font-bold text-[30px] ml-[10px] cursor-pointer">3 Հետևեք պատվերին</p>
                    <p className="font-bold text-[30px] ml-[10px] cursor-pointer">4 Ստուգեք դռան մոտ</p>
                </div>

                <div className="flex flex-col gap-[55px] p-[30px] rounded-[20px] border border-gray-200  w-[500px]">
                    <div className="flex justify-center">
                        <img className="w-[300px] " src="https://www.list.am/img/redesign/delivery-home/guide-sneaker.webp" alt="" />
                    </div>
                    <div className="flex flex-col gap-[px]">
                        <p className="font-bold text-[24px]">24 900 ֏</p>
                        <p className="text-[20px] text-gray-500">Սպորտային կոշիկներ, 41 չափս, նոր</p>
                        <div className="flex gap-[10px] mt-[10px]">
                            <button className="text-purple-700 text-[19px] rounded-[12px] bg-purple-300 p-[10px] text-center w-[420px]">Գնել Հիմա</button>
                            <img className="w-[30px]" src="https://www.list.am/img/redesign/icons/cart-new.svg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
