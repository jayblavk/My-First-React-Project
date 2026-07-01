import Card from "./Card";

function Container() {

  return(

    <section className="bg-blue-800 min-h-screen py-20">

      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-20">

          <h1 className="text-white text-4xl md:text-6xl font-bold">
            
            How Sayf Tech Develops Top-Notch products

          </h1>

          <p className="text-gray-300 text-xl mt-8 max-w-4xl mx-auto">
            That has always been the secret of our consistent success over the years. Below are few steps of the process that we follow.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          <Card
          number = "01"
          title = "Bring them together"
          description = "Boy is a male"
          />

          <Card
          number = "02"
          title = "Bring them together"
          description = "Girl is a Female"
          />

          <Card
          number = "03"
          title = "Bring them together"
          description = "Boy & Girl are different Genders"
          />

        </div>

      </div>
    </section>
  )
};

export default Container