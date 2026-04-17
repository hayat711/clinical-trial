import {
  Microscope,
  Shield,
  Lock,
  Brain,
  Database,
  Monitor,
  FileText,
  Users,
  Heart,
  Activity,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Microscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Clinical Trial Matcher
                </h3>
                <p className="text-sm text-gray-400">
                  Privacy-First Medical AI
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Revolutionizing clinical trial discovery with zero-knowledge
              machine learning. Your medical data stays private while AI finds
              your perfect match.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 text-sm">
                  HIPAA Compliant
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 border border-purple-500/30 rounded-full">
                <Lock className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm">GDPR Ready</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Technology</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-cyan-400" />
                Zero-Knowledge ML
              </li>
              <li className="flex items-center gap-2">
                <Database className="w-4 h-4 text-blue-400" />
                RAG + LLM
              </li>
              <li className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" />
                EZKL Proofs
              </li>
              <li className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-emerald-400" />
                Local Processing
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Documentation
              </li>
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                Community
              </li>
              <li className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                Support
              </li>
              <li className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                API Status
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-12 pt-8 flex items-center justify-between">
          <p className="text-gray-400 text-sm">
            © 2025 Clinical Trial Matcher. Privacy-preserving healthcare
            technology.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Secured by</span>
            <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full">
              <Shield className="w-3 h-3 text-cyan-400" />
              <span className="text-cyan-400 font-medium">zkML</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
