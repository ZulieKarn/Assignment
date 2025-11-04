



// const Footer = () => {
//     return (
//         <div className="bg-[#292838] h-[342px] mt-[100px] flex justify-between p-[100px]">
//             <div className="w-[398px] h-[129px]">
//                 <div className="font-bold text-[30px] text-[#FFFFFF] leading-normal">
//                     Awwwsome</div>
//                 <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                     Our team can create amazing web experiences, beginning with deep market research, practical strategies, and professional execution.

//                 </div>

//             </div>
//             <div className="w-lg h-[198px] flex justify-between">
//                 <div>
//                     <div className="font-semibold text-[18px] text-[#FFFFFF] leading-normal">
//                         About Us
//                     </div>
//                     <div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Works
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Strategy
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Releases
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Press
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Mission
//                         </div>
//                     </div>
//                 </div>
//                 <div>
//                     <div className="font-semibold text-[18px] text-[#FFFFFF] leading-normal">
//                         Customers
//                     </div>
//                     <div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Trending
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Popular
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Customers
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Features
//                         </div>

//                     </div>
//                 </div>
//                 <div>
//                     <div className="font-semibold text-[18px] text-[#FFFFFF] leading-normal">
//                         Support
//                     </div>
//                     <div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Developers
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Support
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Customer Service
//                         </div>
//                         <div className="font-normal text-[16px] text-[#FFFFFFCC] leading-normal">
//                             Guide
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Footer


const Footer = () => {
  return (
    <div className="bg-[#292838] mt-[100px] flex flex-col md:flex-row justify-between p-6 md:p-[100px] gap-10 text-white">
      
      {/* Left Section */}
      <div className="md:w-[398px] flex flex-col gap-4">
        <div className="font-bold text-[24px] md:text-[30px]">
          Awwwsome
        </div>
        <div className="font-normal text-[14px] md:text-[16px] text-[#FFFFFFCC] leading-normal">
          Our team can create amazing web experiences, beginning with deep market research,
          practical strategies, and professional execution.
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col sm:flex-row justify-between w-full md:w-auto gap-10 md:gap-20">
        
        {/* About Us */}
        <div>
          <div className="font-semibold text-[18px] mb-2">About Us</div>
          <div className="flex flex-col gap-1 text-[#FFFFFFCC] text-[14px] md:text-[16px]">
            <div>Works</div>
            <div>Strategy</div>
            <div>Releases</div>
            <div>Press</div>
            <div>Mission</div>
          </div>
        </div>

        {/* Customers */}
        <div>
          <div className="font-semibold text-[18px] mb-2">Customers</div>
          <div className="flex flex-col gap-1 text-[#FFFFFFCC] text-[14px] md:text-[16px]">
            <div>Trending</div>
            <div>Popular</div>
            <div>Customers</div>
            <div>Features</div>
          </div>
        </div>

        {/* Support */}
        <div>
          <div className="font-semibold text-[18px] mb-2">Support</div>
          <div className="flex flex-col gap-1 text-[#FFFFFFCC] text-[14px] md:text-[16px]">
            <div>Developers</div>
            <div>Support</div>
            <div>Customer Service</div>
            <div>Guide</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;

