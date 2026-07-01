

function Flexy(props) {
  return (
    <div className="bg-black text-white p-4">
        <h1 className="bg-blue-700 text-white">this is the head</h1>
        <ul className="flex flex-col">
            <li> {props.title}</li>
            <li>{props.hello}</li>
            <li>we are the bodyyy</li>
            <li>we are the bodyyy</li>
        </ul>
    </div>
  )
}

export default Flexy