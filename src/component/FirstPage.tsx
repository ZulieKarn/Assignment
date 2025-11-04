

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

