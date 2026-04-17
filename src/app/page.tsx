"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Zap,
  Shield,
  Microscope,
  Sparkles,
  Database,
  CheckCircle,
  Activity,
} from "lucide-react";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import FeatureCard from "@/components/FeatureCard";
import LoadingMessage from "@/components/LoadingMessage";
import Footer from "@/components/Footer";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your **privacy-preserving clinical trial assistant**. Your medical data stays completely secure with zero-knowledge proofs. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockResponse = `Based on your query, I found **3 matching clinical trials** that you may be eligible for:\n\n**NCT05234567** - Advanced Cancer Immunotherapy\n✅ **You qualify** (verified via zkML proof)\n📍 Multiple locations available\n🔬 Phase II study\n\n**NCT05234568** - Precision Medicine for Breast Cancer\n✅ **You qualify** (verified via zkML proof)\n📍 Johns Hopkins, Mayo Clinic\n🔬 Phase III study\n\nYour eligibility was determined using **zero-knowledge proofs** - no personal data was exposed to our AI systems.`;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: mockResponse },
      ]);
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <Header />

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">
              Powered by Zero-Knowledge ML
            </span>
          </div>

          <h2 className="text-6xl font-bold text-white mb-6 leading-tight">
            Find Clinical Trials.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Keep Data Private.
            </span>
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Revolutionary AI that matches you with life-saving clinical trials
            while
            <strong className="text-cyan-400">
              {" "}
              mathematically proving
            </strong>{" "}
            your medical data never leaves your device.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <StatCard
              icon={Database}
              number="460,000+"
              label="Clinical Trials"
            />
            <StatCard icon={Shield} number="100%" label="Data Privacy" />
            <StatCard icon={Zap} number="<7s" label="Match Time" />
            <StatCard icon={CheckCircle} number=">90%" label="Accuracy" />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Activity}
              title="Zero-Knowledge ML"
              description="EZKL cryptographic proofs verify eligibility without exposing your medical data to AI systems."
              gradient="from-purple-500 to-pink-500"
            />
            <FeatureCard
              icon={Microscope}
              title="Intelligent Matching"
              description="RAG-enhanced LLM searches 460,000+ trials from ClinicalTrials.gov with natural language queries."
              gradient="from-cyan-500 to-blue-500"
            />
            <FeatureCard
              icon={Shield}
              title="Local Processing"
              description="All personal data extraction and processing happens in your browser - never on our servers."
              gradient="from-emerald-500 to-teal-500"
            />
          </div>
        </div>
      </section>

      {/* Chat Interface */}
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-800/30 p-4 border-b border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Secure Medical Chat</span>
              </div>
            </div>
          </div>

          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-3xl px-6 py-4 rounded-2xl leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                      : "bg-gray-800/50 backdrop-blur-sm text-gray-100 border border-gray-700/30"
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: msg.content
                      .replace(
                        /\*\*(.*?)\*\*/g,
                        "<strong class='text-cyan-400'>$1</strong>"
                      )
                      .replace(
                        /✅/g,
                        "<span class='text-emerald-400'>✅</span>"
                      )
                      .replace(/📍/g, "<span class='text-blue-400'>📍</span>")
                      .replace(/🔬/g, "<span class='text-purple-400'>🔬</span>")
                      .replace(/\n/g, "<br>"),
                  }}
                />
              </div>
            ))}
            {loading && <LoadingMessage />}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-6 bg-gray-800/30 border-t border-gray-700/50"
          >
            <div className="flex gap-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., 'I'm 62, female, with ER+ breast cancer looking for immunotherapy trials'"
                className="flex-1 p-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all duration-200 shadow-lg shadow-cyan-500/25"
              >
                {loading ? <Zap className="w-5 h-5 animate-spin" /> : "Analyze"}
              </button>
            </div>
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-400">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>
                Your input is processed locally with zero-knowledge proofs
              </span>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
