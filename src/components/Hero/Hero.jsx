import React from 'react'
import CoverImg from "../../assets/hero/hero-cover.jpg";
import HeroPng from "../../assets/hero/hero.png";
import { TbBackground } from 'react-icons/tb';

const bgImage={
  backgroundImage: `url(${CoverImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "100%",
  width: "100%",
}


const Hero = () => {
  return (
    <div>
        <div style={bgImage} className="min-h-[550px] ">
          <div className="min-h-[550px] bg-primary/80 flex justify-cente items-center">
            <div className="container">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-40 items-center">
                
              {/*Contain section*/}
                <div className="text-sm text-blue-800 font-semibold">
                  <p>
                    All Image here you will love
                  </p>
                  <h1 className="text-5xl font-bold text-white">
                    Find a Character you like.
                  </h1>
                  <button className="mt-8 bg-gradient-to-r from-purple-700 to-blue-500 inline-block px-6 py-3 rounded-2xl font-semibold text-white">
                    Go Exploring
                  </button>
                </div>
                 {/*Image section*/}
                <div>
                  <img src={HeroPng} alt="" className="mt-40" />
                </div>
              </div>
            </div>
          </div>  
        </div>
    </div>
  );
};

export default Hero