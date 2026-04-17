import {
  Users,
  Monitor,
  Globe,
  Server,
  Brain,
  CheckCircle,
  Shield,
  Zap,
  ChevronDown,
} from "lucide-react";
import FlowStep from "./FlowStep";
import FlowArrow from "./FlowArrow";

export default function DataFlowDiagram() {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
      <h2 className="text-3xl font-bold text-white text-center mb-12">
        Privacy-Preserving Data Flow
      </h2>

      <div className="space-y-8">
        <FlowStep
          num="1"
          title="User Input (Private)"
          desc="You type: 'I'm 62, female, with breast cancer looking for immunotherapy trials'"
          icon={Users}
          color="bg-gradient-to-r from-blue-600 to-blue-500"
          location="Your Device"
        />

        <FlowArrow />

        <FlowStep
          num="2"
          title="Local Extraction (Browser Only)"
          desc="Your device extracts: age=62, gender=Female, condition=breast cancer, treatment=immunotherapy"
          icon={Monitor}
          color="bg-gradient-to-r from-emerald-600 to-emerald-500"
          location="Your Browser"
        />

        <FlowArrow />

        <FlowStep
          num="3"
          title="Anonymized Query (No PII)"
          desc="Sends: {query: 'immunotherapy trials for women with breast cancer', demographics: hashed}"
          icon={Globe}
          color="bg-gradient-to-r from-purple-600 to-purple-500"
          location="Encrypted Channel"
        />

        <FlowArrow />

        <FlowStep
          num="4"
          title="RAG + zkML Processing (Server)"
          desc="Searches trials database + generates EZKL proof of eligibility without seeing your data"
          icon={Server}
          color="bg-gradient-to-r from-cyan-600 to-cyan-500"
          location="Secure Server"
        />

        <FlowArrow />

        <FlowStep
          num="5"
          title="AI Analysis (No Personal Data)"
          desc="LLM explains trials using generic prompt: 'A suitable candidate with relevant medical history...'"
          icon={Brain}
          color="bg-gradient-to-r from-orange-600 to-orange-500"
          location="AI System"
        />

        <FlowArrow />

        <FlowStep
          num="6"
          title="Personalized Response (Local)"
          desc="✅ 'You qualify for NCT123456!' — personalization added using zkML proof in your browser"
          icon={CheckCircle}
          color="bg-gradient-to-r from-emerald-600 to-teal-500"
          location="Your Device"
        />
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8">
        <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-emerald-400" />
            <h3 className="text-xl font-bold text-emerald-400">
              Privacy Guarantees
            </h3>
          </div>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              No PII ever leaves your device
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              AI never sees your age, gender, or diagnosis
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Eligibility proven with cryptographic proof
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              HIPAA and GDPR compliant by design
            </li>
          </ul>
        </div>

        <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6 text-cyan-400" />
            <h3 className="text-xl font-bold text-cyan-400">
              Technical Innovation
            </h3>
          </div>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              EZKL zero-knowledge machine learning
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              RAG-enhanced LLM for precise matching
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              Cryptographic proof verification
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              Real-time processing in &lt;3 seconds
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
