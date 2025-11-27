import { Button } from "./ui/button";
import { InputForm } from "./InputForm";
import { Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  handleSubmit: (query: string) => void;
  isLoading: boolean;
  onCancel: () => void;
}

export function WelcomeScreen({
  handleSubmit,
  isLoading,
  onCancel,
}: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-3xl z-10 space-y-12">
        {/* Header section */}
        <div className="text-center space-y-4 animate-fadeInUp">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
            Deep Search
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Transform your questions into comprehensive research reports
          </p>
        </div>

        {/* Input section */}
        <div className="animate-fadeInUp animation-delay-200">
          <InputForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            context="homepage"
          />
          {isLoading && (
            <div className="mt-4 flex justify-center animate-fadeIn">
              <Button
                variant="outline"
                onClick={onCancel}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 border-red-500/20 hover:border-red-500/40"
              >
                Cancel
              </Button>
            </div>
          )}
        </div>

        {/* Feature hints */}
        <div className="flex items-center justify-center gap-6 text-xs text-neutral-500 animate-fadeInUp animation-delay-400">
          <span>AI-Powered Research</span>
          <span>•</span>
          <span>Comprehensive Analysis</span>
          <span>•</span>
          <span>Detailed Reports</span>
        </div>
      </div>
    </div>
  );
}
