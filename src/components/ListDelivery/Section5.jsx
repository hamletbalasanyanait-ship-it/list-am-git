export default function Section5() {
  return (
    <div className="flex justify-center py-[60px]">
      <div className="flex gap-[90px]">
        <div className="flex w-[653px] flex-col rounded-[30px] bg-gradient-to-b from-[#e8eaf4] to-[#f6f6f8] p-[36px]">
          <p className="text-[48px] font-bold leading-[56px]">
            Հավանեցի՞ք։ Ավելացրեք զամբյուղ
          </p>
          <p className="mt-[20px] text-[20px] leading-[32px] text-gray-500">
            Պահեք ապրանքները զամբյուղում և ընտրեք, թե ինչ պատվիրել։ Ապրանքները
            խմբավորված են վաճառողներով, ամեն վաճառողի համար՝ առանձին ձևակերպում։
          </p>
          <img
            className="mt-auto w-full object-contain"
            src="https://www.list.am/img/redesign/delivery-home/guide-cart-box.webp"
            alt=""
          />
        </div>

        <div className="flex w-[832px] flex-col gap-[40px]">
          <p className="text-[48px] font-bold leading-[56px]">Հարցեր գնման մասին</p>

          <div className="flex flex-col">
            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Ո՞ր ապրանքները կարելի է պատվիրել առաքումով
              </p>
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                +
              </div>
            </div>

            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Ի՞նչ արժե առաքումը
              </p>
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                +
              </div>
            </div>

            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Ե՞րբ կհասնի
              </p>
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                +
              </div>
            </div>

            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Կարելի՞ է վճարել կանխիկ
              </p>
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                +
              </div>
            </div>

            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-t border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Իսկ եթե ապրանքն այն չէ, ինչ պատվիրել եմ
              </p>
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[28px] text-purple-600 group-hover:bg-purple-600 group-hover:text-white">
                +
              </div>
            </div>

            <div className="group flex h-[91px] cursor-pointer items-center justify-between border-y border-gray-200">
              <p className="text-[22px] font-medium group-hover:text-purple-600">
                Որտե՞ղ տեսնեմ իմ պատվերները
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