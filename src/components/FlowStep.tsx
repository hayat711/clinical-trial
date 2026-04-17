import { LucideIcon } from "lucide-react";

interface FlowStepProps {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
  location: string;
}

export default function FlowStep({
  num,
  title,
  desc,
  icon: Icon,
  color,
  location,
}: FlowStepProps) {
  return (
    <div className="flex gap-6 items-start">
      <div
        className={`${color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 shadow-lg`}
      >
        {num}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <Icon className="w-5 h-5 text-cyan-400" />
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-full">
            {location}
          </span>
        </div>
        <p className="text-gray-300 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
