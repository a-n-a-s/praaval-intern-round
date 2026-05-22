import Image from "next/image";
import FloatingCard from "./Components/FloatingCard";
import {Gavel , FileText , CheckSquare , Receipt} from 'lucide-react'
export default function Home() {
  return (
    <div className="bg-[#F4F5F8] h-full px-60  py-20 relative overflow-hidden">
{/* // light right designs */}
      <div className="absolute top-32 right-[-120px] w-[250px] h-[70px] bg-[#E9EDF7] rounded-full rotate-12" />
      <div className="absolute top-[320px] right-[-80px] w-[350px] h-[80px] bg-[#E9EDF7] rounded-full" />
      <div className="absolute top-[220px] right-[-80px] w-[400px] h-[80px] bg-[#E9EDF7] rounded-full" />


{/* // light left designs */}
      <div className="absolute top-[320px] left-[-120px] w-[250px] h-[90px] bg-[#E9EDF7] rounded-full -rotate-12" />
      <div className="absolute top-[420px] left-[-120px] w-[320px] h-[90px] bg-[#E9EDF7] rounded-full" />
      <div className="absolute bottom-[60px] left-[-60px] w-[600px] h-[100px] bg-[#E9EDF7] rounded-full" />


<FloatingCard
  text="Billing"
  color="bg-[#2F42FF]"
  rotate="rotate-12"
  className="top-[300px] right-[380px] w-[300px] h-[70px]"
  icon={<Receipt />}
/>
<FloatingCard
  text="Matters"
  color="bg-[#E37B2C]"
  rotate="-rotate-12"
  className="top-[400px] left-[380px] w-[300px] h-[70px]"
  icon={<Gavel />}
/>
<FloatingCard
  text="Tasks"
  color="bg-[#322847]"
  rotate="rotate-1"
  className="top-[540px] left-[600px] w-[300px] h-[70px]"
  icon={<CheckSquare />}
/>
<FloatingCard
  text="Documents"
  color="bg-[#322847]"
  rotate="-rotate-12"
  className="top-[520px] right-[100px] w-[400px] h-[70px]"
  icon={<FileText />}
/>

<FloatingCard
  color="bg-[#A7A4FF]"
  rotation="-rotate-1"
  className="top-[420px] right-[420px] w-[350px] px-5 py-3"
>
  <div className="flex items-center justify-between gap-2 px-6">
    <img
      src="https://www.praavalegal.com/icons/flaticon-avatar.png"
      className="w-8 h-8 rounded-full"
    />

    <div className="leading-tight">
      <p className="font-semibold text-black text-sm">
        John Doe - Portal
      </p>

      <p className="text-[11px] text-gray-600">
        Hey! Could you please review <br />
        
      </p>
      <p className="text-[11px] text-blue-500">
        MAT-223?
        
      </p>
    </div>
  </div>
</FloatingCard>

      <div className="text-5xl text-[#7377A8] w-1/2 tracking-wide">
        A single platform to <span className="font-extrabold text-[#7377A8]">manage</span> every part of your <span className="font-extrabold text-[#7377A8]">legal work</span>
      </div>
      <div className="text-lg font-bold my-6 text-blue-500 w-1/2 pr-20">
        Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.
      </div>
    </div>
  );
}
