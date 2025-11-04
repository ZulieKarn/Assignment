// import heroImage from "../assets/images/hero image.png"
// const FirstPage = () => {
//     return (
//         <div className="w-[1200px] h-[584px] m-auto">
//             <div className='flex justify-between'>
//                 <div className='w-[500px] h-[467px]'>
//                     <div className="font-extrabold text-[36px] text-[#3B3950] text-left">
//                         We do the work you stay
//                         focused on your
//                         <div>
//                             customers.
//                         </div>

//                     </div>
//                     <div>
//                         <div className="w-[454px] h-[216px]">
//                             <div className="font-normal text-[16px] text-[#797979] text-left">
//                                 Awwwsome. is a digital agency passionate about storytelling, visual design, and technology. We collaborate with companies small to large around the world to help them engage their audiences and build brand awareness.
//                             </div>
//                             <div className="font-normal text-[16px] text-[#797979] text-left">
//                                 Our team can create amazing web experiences, beginning with deep market research, practical strategies, and professional execution.

//                             </div>
//                         </div>

//                         <div className="flex gap-2.5">
//                             <button className="text-[16px] font-semibold bg-[#4E42D9] text-[#FFFFFF] w-[189px] h-[50px] rounded  py-4 px-[30px]">Explore Projects</button>
//                             <button className="text-[16px] font-semibold bg-[#4E42D92E] text-[#4E42D9] w-[133px] h-[50px] rounded">About Us</button>
//                         </div>
//                     </div>
//                     <div></div>
//                 </div>
//                 <div className='w-[578px] h-[584px]'>
//                     <img src={heroImage} alt="heroImage" />
//                 </div>
//             </div>
//         </div>

//     )
// }

// export default FirstPage

import heroImage from "../assets/images/hero image.png";

const FirstPage = () => {
  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 py-10">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          {/* Heading */}
          <div className="font-extrabold text-[28px] md:text-[36px] text-[#3B3950] text-left leading-snug">
            We do the work you stay focused on your
            <div>customers.</div>
          </div>

          {/* Paragraphs */}
          <div className="text-[#797979] text-[14px] md:text-[16px] flex flex-col gap-3">
            <p>
              Awwwsome. is a digital agency passionate about storytelling, visual design,
              and technology. We collaborate with companies small to large around the world
              to help them engage their audiences and build brand awareness.
            </p>
            <p>
              Our team can create amazing web experiences, beginning with deep market research,
              practical strategies, and professional execution.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button className="text-[14px] md:text-[16px] font-semibold bg-[#4E42D9] text-white px-6 py-3 rounded">
              Explore Projects
            </button>
            <button className="text-[14px] md:text-[16px] font-semibold bg-[#4E42D92E] text-[#4E42D9] px-6 py-3 rounded">
              About Us
            </button>
          </div>
        </div>

        {/* Right Section - Hero Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={heroImage}
            alt="hero"
            className="w-full max-w-[500px] md:max-w-[578px] h-auto object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default FirstPage;

