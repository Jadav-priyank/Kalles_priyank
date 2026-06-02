import Img1 from "../assets/1_2a9471ff-024d-40f7-a4b3-a15a058ff334_2022-03-24.webp";
import Img3 from "../assets/watch.webp";
import Img2 from "../assets/bag.webp";
import Img4 from "../assets/shoes.jpg";

function Template() {
  return (
    <div className="px-4 py-10 max-w-6xl mx-auto">
      
      {/* Main Container - md variables altered for strict tablet grid mapping */}
      <div className="grid grid-cols-2 gap-4 md:grid md:grid-cols-2 md:gap-4 lg:flex lg:flex-row lg:gap-7 lg:items-center lg:h-[700px]">
        
        {/* Women */}
        <div className="col-span-2 md:col-span-1 relative w-full lg:w-[40%] h-64 md:h-[350px] lg:h-full rounded-lg overflow-hidden">
          <img
            src={Img1}
            alt="Women"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <a
            href="#"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white py-2 px-6 text-black font-semibold hover:bg-blue-500 hover:text-white transition duration-300 min-w-[120px] text-center"
          >
            Women
          </a>
        </div>

        
        <div className="flex flex-col gap-4 w-full md:contents lg:flex lg:flex-col lg:gap-6 lg:w-[25%] lg:h-full">
          {/* Accessories */}
          <div className="relative w-full h-48 md:h-[350px] lg:h-[48%] rounded-lg overflow-hidden">
            <img
              src={Img2}
              alt="Accessories"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <a
              href="#"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white py-2 px-4 text-sm md:text-base text-black font-semibold hover:bg-blue-500 hover:text-white transition duration-300 whitespace-nowrap"
            >
              Accessories
            </a>
          </div>

          {/* Footwear */}
          <div className="relative w-full h-48 md:h-[350px] lg:h-[48%] rounded-lg overflow-hidden">
            <img
              src={Img4}
              alt="Footwear"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <a
              href="#"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white py-2 px-4 text-sm md:text-base text-black font-semibold hover:bg-blue-500 hover:text-white transition duration-300 whitespace-nowrap"
            >
              Footwear
            </a>
          </div>
        </div>

        {/* Watches */}
        <div className="relative w-full lg:w-[24%] h-full min-h-[400px] md:min-h-0 md:h-[350px] lg:h-full rounded-lg overflow-hidden">
          <img
            src={Img3}
            alt="Watches"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <a
            href="#"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white py-2 px-6 text-black font-semibold hover:bg-blue-500 hover:text-white transition duration-300"
          >
            Watches
          </a>
        </div>
      </div>
    </div>
  );
}

export default Template;