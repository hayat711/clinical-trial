import {
  AlertTriangle,
  CheckCircle,
  Search,
  Shield,
  Monitor,
  Activity,
} from "lucide-react";
import Header from "@/components/Header";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20">
      <Header />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            Privacy-Preserving Clinical Trial Matcher
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A breakthrough zero-knowledge AI system that helps patients find
            life-saving trials while
            <strong className="text-cyan-400">
              {" "}
              mathematically guaranteeing privacy
            </strong>
            .
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">The Problem</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Millions of patients miss life-saving clinical trials because:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <span>
                    They don&apos;t know trials exist for their condition
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <span>
                    Complex eligibility criteria are hard to understand
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <span>Privacy concerns prevent data sharing with AI</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Our Solution</h2>
            <div className="space-y-4 text-gray-300">
              <p>Revolutionary privacy-preserving AI that:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Matches patients with relevant trials instantly</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>
                    Uses natural language - no medical expertise needed
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Guarantees privacy with zero-knowledge proofs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={Search}
            title="Intelligent Search"
            description="RAG-enhanced LLM searches 460,000+ trials with natural language understanding."
            gradient="from-cyan-500 to-blue-500"
          />
          <FeatureCard
            icon={Shield}
            title="Zero-Knowledge Proofs"
            description="EZKL cryptographic proofs verify eligibility without exposing patient data."
            gradient="from-purple-500 to-pink-500"
          />
          <FeatureCard
            icon={Monitor}
            title="Local Processing"
            description="All sensitive data processing happens in your browser - never on our servers."
            gradient="from-emerald-500 to-teal-500"
          />
          <FeatureCard
            icon={Activity}
            title="HIPAA Compliant"
            description="Built from the ground up for healthcare privacy and regulatory compliance."
            gradient="from-orange-500 to-red-500"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}
