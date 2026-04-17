"use client";

import { Shield, EyeOff, Lock, Monitor, Heart } from "lucide-react";
import Header from "@/components/Header";
import PrivacyCard from "@/components/PrivacyCard";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-900/20 to-cyan-900/20">
      <Header />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            <Shield className="inline-block w-12 h-12 mr-4 text-emerald-400" />
            Medical Data Confidentiality
          </h1>
          <p className="text-xl text-gray-300">
            Your health data stays private —{" "}
            <strong className="text-emerald-400">mathematically proven</strong>.
          </p>
        </div>

        <div className="space-y-8">
          <PrivacyCard
            title="No PII to LLM"
            desc="Your age, gender, diagnosis, and medical history are processed locally. Only anonymized queries reach our AI."
            risk="❌ Traditional AI: LLM sees '62-year-old woman with ER+ metastatic breast cancer'"
            safe="✅ Our zkML: LLM sees 'Find trials for postmenopausal women with hormone-positive advanced cancer'"
            icon="eye-off"
            color="red"
          />

          <PrivacyCard
            title="Zero-Knowledge Proof"
            desc="Eligibility is proven cryptographically using EZKL — no raw patient data is ever shared with servers."
            risk="❌ Traditional: System trusts model output without verification"
            safe="✅ zkML Proof: Verified with '0x4a7b...' hash — no PII exposed"
            icon="lock"
            color="purple"
          />

          <PrivacyCard
            title="Local Personalization"
            desc="Final responses are personalized in your browser using zkML proofs — not by remote AI systems."
            risk="❌ Traditional: LLM must see 'You qualify' — requires full access to your data"
            safe="✅ Local: Generic AI response + zkML proof = '✅ You qualify for NCT123456!'"
            icon="monitor"
            color="cyan"
          />
        </div>

        <div className="mt-16 bg-gradient-to-br from-emerald-900/30 to-teal-900/30 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8 text-center">
          <Heart className="w-12 h-12 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Purpose-Built for Healthcare Privacy
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
            This system is architected from the ground up to protect sensitive
            medical data — ensuring compliance with HIPAA, GDPR, and ethical AI
            standards in clinical research. Every component is designed with
            privacy-first principles.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
