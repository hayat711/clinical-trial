import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  number: string;
  label: string;
}

export default function StatCard({ icon: Icon, number, label }: StatCardProps) {
  return (
    <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 text-center hover:bg-gray-800/50 transition-all duration-200">
      <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
      <div className="text-2xl font-bold text-white mb-1">{number}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  );
}
