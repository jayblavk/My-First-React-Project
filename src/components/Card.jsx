function Card({number, title, description}) {

    return (

        <div className="bg-blue-800 border border-amber-300 p-10 shadow-xl hover:shadow-2xl transition duration-300">

            <h2 className="text-blue-300 font-bold text-6xl">{number}</h2>

            <h1 className="text-white font-semibold mt-10">{title}</h1>

            <p className="text-gray-300 text-xl mt-10 leading-10">{description}</p>

        </div>
    )
};

export default Card