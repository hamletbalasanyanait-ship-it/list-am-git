
export default function
    () {
    return (
        <div >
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
                    <p className="text-blue-500 text-[24px]"><ins>Հաճախակի տրվող հարցեր</ins></p>
                    <p className="text-blue-500 text-[24px]"><ins>Ինչո՞ւ են հեռացվում և արգելափակվում հայտարարությունները</ins></p>
                    <p className="text-blue-500 text-[24px]"><ins>Ինչպե՞ս տեղեկացնել խախտման մասին</ins></p>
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
                    <div className="flex justify-between pr-[20px] pl-[20px]  items-center">
                        <p className="text-gray-500 text-[20px]">Կցել նկար</p>
                        <div className="w-[400px] h-[170px] flex items-center justify-center p-[20px] rounded-[20px] border border-gray-300 bg-white">
                            <img src="https://www.list.am/img/uploader-icon.svg" alt="" />
                            <p className="text-[18px]">Քաշեք ֆայլերը կամ <ins>վերբեռնեք սարքից</ins></p>
                        </div>
                    </div>

                    <div className="flex justify-between pr-[20px] pl-[20px]  items-center">
                        <p className="text-gray-500 text-[20px]">Կցել նկար</p>
                        <div className="flex gap-[10px] ">
                            <img className="w-[100px] rounded-[12px] " src="https://www.list.am/img/?pp=2&token=ckt2L1hGMkxBWU1CWFVacXMwc2pOUT09&h=702ab340fdb523f6f7bb937dca458410" alt="" />
                            <input className="p-[12px] rounded-[10px] w-[100px]  bg-white border border-gray-300" type="text" />
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <button className="text-white rounded-[10px] bg-blue-500 p-[12px] text-[20px] w-[150px] mt-[20px] cursor-pointer " >Ուղարկել</button>
                    </div>
                </div>
            </div>
        </div >
    )
}
