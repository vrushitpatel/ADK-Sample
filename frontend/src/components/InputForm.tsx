import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Loader2, Send, Sparkles } from "lucide-react";

interface InputFormProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
  context?: "homepage" | "chat";
}

export function InputForm({
  onSubmit,
  isLoading,
  context = "homepage",
}: InputFormProps) {
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSubmit(inputValue.trim());
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const placeholderText =
    context === "chat"
      ? "Continue the conversation..."
      : "What would you like to research today?";

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className={`relative transition-all duration-200 ${isFocused ? 'ring-2 ring-purple-500/20' : ''} rounded-2xl`}>
        <div className="flex items-end gap-3 bg-neutral-900/40 backdrop-blur-xl rounded-2xl border border-white/10 px-4 py-3 transition-all duration-200 hover:border-white/20">
          <Textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholderText}
            rows={1}
            className="flex-1 resize-none bg-transparent border-0 shadow-none focus-visible:ring-0 px-0 py-1 min-h-[24px] placeholder:text-neutral-500"
          />

          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !inputValue.trim()}
            className="flex-shrink-0 rounded-xl transition-all duration-200"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {context === "homepage" && !isLoading && (
        <p className="text-xs text-neutral-500 mt-3 text-center">
          Press <kbd className="px-1.5 py-0.5 rounded bg-neutral-800/60 border border-white/10 text-[10px]">Enter</kbd> to send, <kbd className="px-1.5 py-0.5 rounded bg-neutral-800/60 border border-white/10 text-[10px]">Shift + Enter</kbd> for new line
        </p>
      )}
    </form>
  );
}
