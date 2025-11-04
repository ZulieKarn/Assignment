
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

