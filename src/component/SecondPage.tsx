
import iconWeb from "../assets/images/icon-web-app.png";
import iconSeo from "../assets/images/icon-seo.png";
import iconGame from "../assets/images/icon-game.png";
import iconAi from "../assets/images/icon-ai.png";

const SecondPage = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="flex flex-col justify-center">
        <div className="font-medium text-[28px] sm:text-[32px] text-[#3B3950] leading-relaxed text-center mb-10">
          What we do
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {/* Web Application */}
          <div className="flex flex-col justify-center items-center w-full">
            <img src={iconWeb} alt="Web Application" className="w-[90px] h-[90px] mb-4" />
            <div className="w-full max-w-[285px]">
              <div className="font-medium text-[22px] sm:text-[25px] text-[#3B3950] leading-normal">
                Web Application
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] leading-normal mt-2">
                Platform independent business solutions for maximum availability
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="flex flex-col justify-center items-center w-full">
            <img src={iconSeo} alt="SEO" className="w-[90px] h-[90px] mb-4" />
            <div className="w-full max-w-[285px]">
              <div className="font-medium text-[22px] sm:text-[25px] text-[#3B3950] leading-normal">
                SEO
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] leading-normal mt-2">
                Let the world find you on top of others
              </div>
            </div>
          </div>

          {/* Game Development */}
          <div className="flex flex-col justify-center items-center w-full">
            <img src={iconGame} alt="Game Development" className="w-[90px] h-[90px] mb-4" />
            <div className="w-full max-w-[285px]">
              <div className="font-medium text-[22px] sm:text-[25px] text-[#3B3950] leading-normal">
                Game Development
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] leading-normal mt-2">
                Interactive games with perfect graphics
              </div>
            </div>
          </div>

          {/* IoT / AI / Robotics */}
          <div className="flex flex-col justify-center items-center w-full">
            <img src={iconAi} alt="IoT AI Robotic" className="w-[90px] h-[90px] mb-4" />
            <div className="w-full max-w-[285px]">
              <div className="font-medium text-[22px] sm:text-[25px] text-[#3B3950] leading-normal">
                IoT / AI / Robotics
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] leading-normal mt-2">
                Advanced autonomous technologies to make life simple
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondPage;

