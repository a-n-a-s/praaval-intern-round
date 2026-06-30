import Image from "next/image";
import FloatingCard from "./Components/FloatingCard";
import {Gavel , FileText , CheckSquare , Receipt} from 'lucide-react'
export default function Home() {
  return (
    <div className="bg-[#F4F5F8] dark:bg-[#0B0F19] min-h-screen px-6 py-10 lg:px-[16.6vw] lg:py-[5.5vw] relative overflow-hidden transition-colors duration-300">
{/* // light right designs */}
      <div className="hidden lg:block absolute top-[8.8vw] right-[-8.3vw] w-[17.3vw] h-[4.8vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full rotate-12 transition-colors duration-300" />
      <div className="hidden lg:block absolute top-[22.2vw] right-[-5.5vw] w-[24.3vw] h-[5.5vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full transition-colors duration-300" />
      <div className="hidden lg:block absolute top-[15.2vw] right-[-5.5vw] w-[27.7vw] h-[5.5vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full transition-colors duration-300" />


{/* // light left designs */}
      <div className="hidden lg:block absolute top-[18.2vw] left-[-8.3vw] w-[17.3vw] h-[6.2vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full -rotate-12 transition-colors duration-300" />
      <div className="hidden lg:block absolute top-[26.1vw] left-[-8.3vw] w-[22.2vw] h-[6.2vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full transition-colors duration-300" />
      <div className="hidden lg:block absolute bottom-[4.1vw] left-[-4.1vw] w-[32.6vw] h-[6.9vw] bg-[#E9EDF7] dark:bg-[#1A2235] rounded-full transition-colors duration-300" />


<FloatingCard
  text="Billing"
  color="bg-[#2F42FF]"
  rotate="rotate-12"
  className="hidden lg:flex lg:absolute lg:top-[22.8vw] lg:right-[17.3vw] lg:w-[20.8vw] lg:h-[4.8vw]"
  icon={<Receipt className="w-5 h-5 lg:w-[1.66vw] lg:h-[1.66vw]" />}
/>
<FloatingCard
  text="Matters"
  color="bg-[#E37B2C]"
  rotate="-rotate-12"
  className="hidden lg:flex lg:absolute lg:top-[24.7vw] lg:left-[22.3vw] lg:w-[20.8vw] lg:h-[4.8vw]"
  icon={<Gavel className="w-5 h-5 lg:w-[1.66vw] lg:h-[1.66vw]" />}
/>
<FloatingCard
  text="Tasks"
  color="bg-[#322847]"
  rotate="rotate-6"
  className="hidden lg:flex lg:absolute lg:top-[36.5vw] lg:left-[31.6vw] lg:w-[20.8vw] lg:h-[4.8vw]"
  icon={<CheckSquare className="w-5 h-5 lg:w-[1.66vw] lg:h-[1.66vw]" />}
/>
<FloatingCard
  text="Documents"
  color="bg-[#322847]"
  rotate="-rotate-12"
  className="hidden lg:flex lg:absolute lg:top-[36.1vw] lg:right-[6.9vw] lg:w-[27.7vw] lg:h-[4.8vw]"
  icon={<FileText className="w-5 h-5 lg:w-[1.66vw] lg:h-[1.66vw]" />}
/>

<FloatingCard
  color="bg-[#A7A4FF] dark:bg-[#5C58A5] transition-colors duration-300"
  rotation="-rotate-1"
  className="relative lg:absolute w-full max-w-[350px] mx-auto mt-12 mb-8 lg:mt-0 lg:mb-0 lg:top-[29.1vw] lg:right-[29.1vw] lg:w-[24.3vw] lg:h-[5.5vw] px-4 py-3 lg:px-[1.3vw] lg:py-[0.8vw] flex justify-center lg:justify-start"
>
  <div className="flex items-center justify-between gap-4 lg:gap-[1.6vw] px-2 lg:px-[1.6vw] w-full">
    <img
      src="https://www.kindpng.com/picc/m/78-786207_user-avatar-png-user-avatar-icon-png-transparent.png"
      className="w-10 h-10 lg:w-[2.2vw] lg:h-[2.2vw] rounded-full"
    />

    <div className="leading-tight text-left">
      <p className="font-semibold text-black dark:text-white text-sm lg:text-[0.97vw] transition-colors duration-300">
        John Doe - Portal
      </p>

      <p className="text-xs lg:text-[0.76vw] text-gray-600 dark:text-gray-300 transition-colors duration-300">
        Hey! Could you please review <br />
        
      </p>
      <p className="text-xs lg:text-[0.76vw] text-blue-500 dark:text-blue-300 transition-colors duration-300">
        MAT-223?
        
      </p>
    </div>
  </div>
</FloatingCard>

      <div className="text-4xl lg:text-[3.33vw] text-[#7377A8] dark:text-[#A6ABC8] w-full lg:w-[50vw] tracking-wide transition-colors duration-300 text-center lg:text-left mt-8 lg:mt-0">
        A single platform to <span className="font-semibold text-[#7377A8] dark:text-[#A6ABC8]">manage</span> every part of your <span className="font-bold text-[#7377A8] dark:text-[#A6ABC8]">legal work</span>
      </div>
      <div className="text-base lg:text-[1.25vw] font-semibold my-6 lg:my-[1.66vw] text-blue-500 dark:text-blue-400 w-full lg:w-[50vw] pr-0 lg:pr-[5.5vw] transition-colors duration-300 text-center lg:text-left">
        Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.
      </div>
    </div>
  );
}
