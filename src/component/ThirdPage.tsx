// import React from 'react'
// import frama from "../assets/images/Frame 91.png"
// import fromab from "../assets/images/Frame 91 (2).png"
// import fromC from "../assets/images/Frame 91 (3).png"
// const ThirdPage = () => {
//     return (
//         <div className='w-[1200px] h-[620px] m-auto'>
//              <div className='flex flex-col gap-10'>

//             <div className='w-[559px] h-[101px] m-auto'>
//                 <div className="font-bold text-[32px] text-[#3B3950] leading-relaxed h-[57px] w-[196px] items-center flex justify-center m-auto">
//                     Blogs</div>
//                 <div className="font-normal text-[16px] text-[#797979] leading-normal">
//                     Insights, thoughts, industry trends, marketing tips, eDesign news, nerdy stuff, it's all here.</div>
//             </div>
//             <div className='flex justify-between gap-2'>
//                 <div>
//                     <div className='h-[313px] w-[386px]'>
//                         <img src={frama} alt="" />
//                     </div>
//                     <div className='w-[386px] h-[153px] flex flex-col gap-2'>
//                         <div className="font-medium text-[18px] text-[#3B3950] leading-normal text-left">
//                             LaserNetUs Website Launch
//                         </div>
//                         <div className="font-normal text-[16px] text-[#797979] leading-normal text-left">
//                             LaserNetUs has a new brand identity and website designed by eDesign Interactive. The homepage is dynamic and eye-catching. The website aims to highlight the innovative nature of high-intensity laser technology
//                         </div>
//                     </div>

//                 </div>
//                 <div>
//                     <div className='h-[313px] w-[386px]'>
//                         <img src={fromab} alt="" />
//                     </div>
//                     <div className='w-[386px] h-[153px] flex flex-col gap-2'>
//                         <div className="font-medium text-[18px] text-[#3B3950] leading-normal text-left">
//                             How we helped an Orthopedic Practice Increase their traffic
//                         </div>
//                         <div className="font-normal text-[16px] text-[#797979] leading-normal text-left">
//                             We are honored and excited to be working with The Orthopedic Institute of New Jersey, the largest practice in northwest New Jersey.
//                         </div>
//                     </div>

//                 </div>
//                 <div>
//                     <div>
//                         <img src={fromC} alt="" />
//                     </div>
//                     <div className='w-[386px] h-[153px] flex flex-col gap-2'>
//                         <div className="font-medium text-[18px] text-[#3B3950] leading-normal text-left">
//                             The Increasing importance of Web Accessibility
//                         </div>
//                         <div className="font-normal text-[16px] text-[#797979] leading-normal text-left">
//                             Is your website accessible to visitors with impairments?
//                         </div>
//                     </div>

//                 </div>

//             </div>
//             <div className="flex justify-center">
//                 <button className="text-[16px] font-semibold bg-[#4E42D9] text-[#FFFFFF] w-[125px] h-[50px] rounded  py-4 px-[30px]">View All</button>
//             </div>
//         </div>
//         </div>
       

//     )
// }

// export default ThirdPage

import React from 'react';
import frama from "../assets/images/Frame 91.png";
import fromab from "../assets/images/Frame 91 (2).png";
import fromC from "../assets/images/Frame 91 (3).png";

const ThirdPage = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <div className="flex flex-col gap-10">
        
        {/* Heading Section */}
        <div className="text-center max-w-[600px] mx-auto">
          <div className="font-bold text-[28px] sm:text-[32px] text-[#3B3950] leading-relaxed mb-3">
            Blogs
          </div>
          <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] leading-normal">
            Insights, thoughts, industry trends, marketing tips, eDesign news, nerdy stuff — it's all here.
          </div>
        </div>

        {/* Blog Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blog Card 1 */}
          <div className="flex flex-col">
            <img src={frama} alt="Blog 1" className="rounded-md w-full h-auto mb-4" />
            <div className="flex flex-col gap-2">
              <div className="font-medium text-[18px] text-[#3B3950] text-left">
                LaserNetUs Website Launch
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] text-left">
                LaserNetUs has a new brand identity and website designed by eDesign Interactive. The homepage is dynamic and eye-catching, highlighting the innovative nature of high-intensity laser technology.
              </div>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="flex flex-col">
            <img src={fromab} alt="Blog 2" className="rounded-md w-full h-auto mb-4" />
            <div className="flex flex-col gap-2">
              <div className="font-medium text-[18px] text-[#3B3950] text-left">
                How we helped an Orthopedic Practice Increase their traffic
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] text-left">
                We are honored and excited to be working with The Orthopedic Institute of New Jersey, the largest practice in northwest New Jersey.
              </div>
            </div>
          </div>

          {/* Blog Card 3 */}
          <div className="flex flex-col">
            <img src={fromC} alt="Blog 3" className="rounded-md w-full h-auto mb-4" />
            <div className="flex flex-col gap-2">
              <div className="font-medium text-[18px] text-[#3B3950] text-left">
                The Increasing Importance of Web Accessibility
              </div>
              <div className="font-normal text-[15px] sm:text-[16px] text-[#797979] text-left">
                Is your website accessible to visitors with impairments?
              </div>
            </div>
          </div>
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-6">
          <button className="text-[16px] font-semibold bg-[#4E42D9] text-white px-6 py-3 rounded-md hover:bg-[#3a33b5] transition">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThirdPage;

