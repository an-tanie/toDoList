export default function Footer({total,completeds,clear}) {
  return (
    <div className=" flex justify-between items-center">
        <span>{completeds}/{total}</span>
        <button className=" bg-blue-900 text-white px-3 py-1 rounded transition duration-500 hover:bg-[#355f9f]" onClick={clear}>clear completeds</button>
    </div>
  )
}
