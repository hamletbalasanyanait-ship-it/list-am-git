
export default function Section1() {
  return (
    <div>
      <div className="flex flex-col gap-[40px] justify-center items-center">
        <div className="flex flex-col gap-[15px] justify-center items-center">
          <p className="text-[24px]">List.am Մուտք</p>
          <input type="text" placeholder="Հեռախոս կամ էլ․փոստ" className="p-[15px] rounded-[10px] w-[450px] border border-gray-200" />
          <input type="text" placeholder="Գաղտնաբառ" className="p-[15px] rounded-[10px] w-[450px] border border-gray-200" />
          <button className="bg-blue-600 text-white p-[15px] rounded-[10px] w-[450px] text-center">Մուտք</button>
        </div>

        <div className="flex flex-col gap-[15px] justify-center items-center">
          <p className="bg-lime-50 p-[10px] rounded-[15px] flex items-cente gap-[10px]"><img src="https://www.list.am/img/redesign/icons/verified-user-green.svg" alt="" />Հաստատված օգտատեր</p>
          <p className="text-[20px]">Առանձնացեք imID նշանով</p>
          <button className="w-[450px] bg-black text-white text-align p-[18px] rounded-[10px]">Մուտք imID-ով</button>
          <p className="text-center text-[20px]">կամ</p>
          <div className="flex gap-[50px]">
            <img className="w-[50px]" src="https://www.list.am/img/social-login/google.svg" alt="" />
            <img className="w-[50px]" src="https://www.list.am/img/social-login/fb.svg" alt="" />
            <img className="w-[50px]" src="https://www.list.am/img/social-login/mailru.svg" alt="" />
            <img className="w-[50px]" src="https://www.list.am/img/social-login/vk.svg" alt="" />
            <img className="w-[50px]" src="https://www.list.am/img/social-login/yandex.svg" alt="" />
          </div>
          <p className="text-[20px] text-cneter">Դեռ գրանցված չե՞ք</p>
          <button className="bg-cyan-100 text-blue-500 w-[450px] p-[15px] rounded-[10px] text-[20px]">Գրանցում</button>

        </div>
      </div>
    </div>
  )
}
