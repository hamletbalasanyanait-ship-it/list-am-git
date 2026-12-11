export default function Section() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-14 py-10">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[repeat(3,359px)] lg:gap-x-12">

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Օգտագործման պայմաններ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Գաղտնիության քաղաքականություն</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Աշխատանք հայտարարությունների հետ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես պատասխանել հայտարարությանը</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Նախընտրած</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես տեղադրել հայտարարություն</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Անվճար հայտարարությունների տեղադրման լիմիտներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հայտարարությունների կառավարում</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հայտարարությունների ապակողմնորոշում</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հայտարարությունների մոդերացիա</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչու են հեռացվում կամ արգելափակվում հայտարարությունները</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես տեղեկացնել խախտման մասին</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Գնել առաքումով</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հաճախակի տրվող հարցեր</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հաճախակի տրվող հարցեր վաճառողների համար</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Վերադարձի և փոխանակման քաղաքականություն</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հրապարակային օֆերտա</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Հավելյալ ծառայություններ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Թոփ հայտարարություններ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Տեղադրել Գլխավոր էջում</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հայտարարությունների պիտակներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հաշվի տեսակներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հայտարարությունների փաթեթներ</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Խորհուրդներ վաճառողներին</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես արդյունավետ վաճառել List-ում</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես են կապվում գնորդն ու վաճառողը</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ի՞նչ անել, եթե առարկան երկար ժամանակ չի վաճառվում</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Վճարումներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Վճարում վճարային տերմինալների միջոցով</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Վճարում բանկային քարտով</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Այլ վճարման մեթոդներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Դրամական միջոցների վերադարձ</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Իմ հայտարարությունները</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Գործընկերություններ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">List.am-ի Դրամապանակը</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Կարգավորումներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Հաշվի կառավարում</p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-2xl font-semibold leading-8 text-gray-900">Անվտանգություն</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես անվտանգ վաճառել</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես անվտանգ գնել</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Աշխատանքի անվտանգ որոնում</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպես անվտանգ փնտրել անշարժ գույք</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">SMS և հեռախոսային խաբեբայություն</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Արտասահմանյան խաբեբաներ</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինչպիսի քայլեր է ձեռնարկում List.am-ը օգտատերերի անվտանգության համար</p>
            <p className="text-lg leading-7 text-gray-900 hover:text-blue-600 cursor-pointer">Ինքնության նույնականացում</p>
          </div>

          <div>
            <p className="text-2xl font-semibold leading-8 text-gray-900">Հետադարձ կապ</p>
            
          </div>
        </div>

      </div>
    </div>
  );
}