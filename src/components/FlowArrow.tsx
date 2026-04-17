import { ChevronDown } from "lucide-react";

export default function FlowArrow() {
  return (
    <div className="flex justify-center">
      <div className="w-px h-8 bg-gradient-to-b from-cyan-500 to-transparent"></div>
      <ChevronDown className="w-6 h-6 text-cyan-400 -ml-3 -mr-3" />
      <div className="w-px h-8 bg-gradient-to-t from-cyan-500 to-transparent"></div>
    </div>
  );
}
