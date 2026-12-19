export default function Section4() {
    return (
        <div className="flex justify-center py-[60px]">
            <div className="flex gap-[90px]">
                <div className="flex w-[653px] flex-col rounded-[30px] bg-gradient-to-b from-[#e8eaf4] to-[#f6f6f8] p-[36px]">
                    <p className="text-[48px] font-bold leading-[56px]">
                        Աճեք List-ի հետ
                    </p>
                    <p className="mt-[20px] text-[20px] leading-[32px] text-gray-500">
                        Խանութ, առաջխաղացում և վաճառքի գործիքներ՝ մեկ վայրում։
                    </p>
                    <img
                        className="mt-auto w-full object-contain mt-[100px]"
                        src="https://www.list.am/img/redesign/delivery-home/banner-shop-bg.webp"
                        alt=""
                    />
                </div>

                <div className="flex w-[832px] flex-col gap-[40px]">
                    <p className="text-[48px] font-bold leading-[56px]">Հարցեր գնման մասին</p>

                    <div className="flex flex-col">
                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                               Ո՞վ կարող է դառնալ վաճառող
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>

                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                               Ե՞րբ կարող եմ միացնել առաքումը
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>

                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                               Ի՞նչ է լինում, երբ պատվեր է գալիս
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>

                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                               Ո՞վ է վճարում առաքման համար
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>

                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                                Ե՞րբ կստանամ գումարը
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>

                        <div className="group flex h-[91px] cursor-pointer items-center justify-between border-y border-gray-200">
                            <p className="text-[22px] font-medium group-hover:text-purple-600">
                                Իսկ եթե գնորդը մերժի ծանրոցը
                            </p>
                            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                                +
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}