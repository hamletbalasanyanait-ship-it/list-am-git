
export default function Section1() {
  return (
    <div>
        <div className="flex justify-center flex-col items-center">
                <div className="flex gap-[30px] justify-center items-center w-full ">
                    <p className="text-center text-blue-600 text-[20px] p-[20px] bg-blue-100 rounded-[15px]">Բաժիններ</p>
                    <div className=" flex gap-[30px] bg-gray-100 p-[20px] rounded-[15px] " >
                        <img src="https://www.list.am/img/redesign/icons/header/search-20-muted.svg" alt="" />
                        <input className="text-gray-700 text-lg text-start w-[1000px]" type="text" placeholder="Որոնում" />
                        <img className="w-[30px] cursor-pointer" src="https://www.list.am/img/redesign/icons/image-search.svg" alt="" />
                    </div>
                </div>


                
            </div>
    </div>
  )
}
