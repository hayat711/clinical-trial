export default function LoadingMessage() {
  return (
    <div className="flex justify-start">
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/30 text-gray-100 px-6 py-4 rounded-2xl max-w-md">
        <div className="flex items-center gap-4">
          <div className="flex space-x-1">
            <div
              className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
          <div>
            <div className="text-sm text-cyan-400 font-medium mb-1">
              Processing with zkML...
            </div>
            <div className="text-xs text-gray-400">
              Generating zero-knowledge proof of eligibility
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
