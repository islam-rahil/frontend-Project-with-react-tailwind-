import React from "react";

export default function Service() {



  const serviceDetails = [
    {
      title: "Made in Algeria",
      description: "Nos produits sont élaborés en plein cœur d'Alger à Bab Ezzouar.",
      bcolor: "bg-gray-200" ,
      tcolor:"text-black"
    },
    {
      title: "Made in Algeria",
      description: "Nos produits sont élaborés en plein cœur d'Alger à Bab Ezzouar.",
      bcolor: "bg-black",
      tcolor:"text-white"
    },
    {
      title: "Made in Algeria",
      description: "Nos produits sont élaborés en plein cœur d'Alger à Bab Ezzouar.",
      bcolor: "bg-black",
      tcolor:"text-white"
    },
    {
      title: "Made in Algeria",
      description: "Nos produits sont élaborés en plein cœur d'Alger à Bab Ezzouar.",
       bcolor: "bg-gray-200",
      tcolor:"text-black"
     
    },
  ];

 

  return (
    <div className="flex flex-col lg:flex-row justify-center gap-6 p-4 lg:ml-24 lg:mr-24  ">
      <div className="flex flex-col justify-center bg-black p-8 rounded items-center text-center lg:max-h-88 lg:min-w-60">
        <div className="max-w-xs">
          <h2 className="text-white font-semibold text-xl mb-6">
            Vos avantages en achetant chez nous.
          </h2>
          <h2 className="text-white font-semibold text-xl mt-6">
            Ou pourquoi ne pas acheter ailleurs.
          </h2>
        </div>
        <button className="bg-cyan-600 text-white w-48 p-3 mt-8 rounded shadow-lg hover:bg-cyan-700 transition duration-300">
          Notre Garantie Qualité
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-2">
        {serviceDetails.map((service, index) => (
          <div
            key={index}
            className={`${service.bcolor} flex flex-col p-5 rounded shadow-md hover:shadow-lg transition-shadow duration-300`}
          >
            <h2 className={`${service.tcolor} font-semibold text-lg mb-4`}>{service.title}</h2>
            <p className={`${service.tcolor}`}>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
