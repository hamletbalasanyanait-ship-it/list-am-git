
export default function
    () {
    return (
        <div>
            <div className="flex flex-col pl-[400px] pr-[400px]  gap-[25px]">
                <p>
                    <span className="text-gray-400 cursor-pointer hover:text-blue-400 ; ">Գլխավոր - </span>
                    <span className="text-gray-400 cursor-pointer hover:text-blue-400 ; ">Տեղեկանք - </span>
                    <span className="text-gray-400 cursor-pointer hover:text-blue-400 ; ">Հետադարձ կապ</span>
                </p>
                <p className="font-bold text-[48px]">Հետադարձ կապ</p>
                <p className="text-[20px] ">Ունեք դիտողություններ`գրե՛ք մեզ: Մենք գնահատում ենք հետադարձ կապը: Սա Ձեր կայքն է, <br /> և Ձեր առաջարկներն օգնում են մեզ բարելավել այն:</p>
                <p className="text-[20px] ">Խնդրում ենք նկարագրել Ձեր հարցը հնարավորինս մանրամասն: Եթե Ձեր հարցը կապված է <br /> արդեն գոյություն ունեցող հայտարարության <br /> հետ, խնդրում ենք նշել հայտարարության համարը:</p>
                <p className="text-[32px] font-bold">Օգտակար տեղեկություն</p>
                <div className="flex flex-col gap-[5px]">
                    <p className="text-blue-500 text-[24px]">Հաճախակի տրվող հարցեր</p>
                    <p className="text-blue-500 text-[24px]">Ինչո՞ւ են հեռացվում և արգելափակվում հայտարարությունները</p>
                    <p className="text-blue-500 text-[24px]">Ինչպե՞ս տեղեկացնել խախտման մասին</p>
                </div>
                <div className="flex flex-col gap-[25px] w-[950px] bg-gray-200 rounded-[15px] p-[17px] mt-[50px] ">
                    <div className="flex justify-between pr-[20px] pl-[20px] items-center">
                        <p className="text-gray-500 text-[20px]">Ձեր Էլ.փոստի հասցեն</p>
                        <input className="p-[12px] rounded-[10px] w-[400px] bg-white border border-gray-300" type="text" />
                    </div>
                    <div className="flex justify-between pr-[20px] pl-[20px]  items-center">
                        <p className="text-gray-500 text-[20px]">Ձեր հաղորդագրությունը</p>
                        <input className="p-[12px] rounded-[10px] w-[400px] h-[150px] bg-white border border-gray-300" type="text" />
                    </div>
                    
                </div>
            </div>
        </div >
    )
}
