import Header from "@/components/Header";
import DataFlowDiagram from "@/components/DataFlowDiagram";
import Footer from "@/components/Footer";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-indigo-900/20">
      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">How It Works</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how your data stays completely private while our AI helps you
            find clinical trials.
          </p>
        </div>

        <DataFlowDiagram />
      </div>

      <Footer />
    </div>
  );
}
