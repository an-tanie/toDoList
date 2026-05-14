export default function Footer({total,completeds,clear}) {
  return (
    <div>
        <span>{completeds}/{total}</span>
        <button onClick={clear}>clear completeds</button>
    </div>
  )
}
