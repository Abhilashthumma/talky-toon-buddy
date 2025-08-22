import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Mic, Square } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
  placeholder?: string;
}

const ChatInput = ({ 
  onSendMessage, 
  isLoading = false, 
  placeholder = "Ask me anything..." 
}: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // TODO: Implement voice recording functionality
  };

  return (
    <div className="p-6 border-t border-border bg-gradient-chat">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        {/* Voice Recording Button */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={toggleRecording}
          className={`
            transition-all duration-300 
            ${isRecording 
              ? 'bg-destructive/20 border-destructive text-destructive hover:bg-destructive/30' 
              : 'hover:bg-accent/20 border-muted-foreground/20'
            }
          `}
        >
          {isRecording ? (
            <Square className="h-4 w-4" />
          ) : (
            <Mic className="h-4 w-4" />
          )}
        </Button>

        {/* Message Input */}
        <div className="flex-1 relative">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={isLoading}
            className="
              pr-12 h-12 text-base
              bg-muted/50 border-muted-foreground/20
              focus:border-primary/50 focus:ring-primary/20
              placeholder:text-muted-foreground
              transition-all duration-300
            "
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.1s]" />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
              </div>
            </div>
          )}
        </div>

        {/* Send Button */}
        <Button
          type="submit"
          disabled={!message.trim() || isLoading}
          className="
            h-12 px-6
            bg-gradient-primary text-primary-foreground
            hover:shadow-glow-primary
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-300
            animate-gradient
          "
        >
          <Send className="h-4 w-4" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
};

export default ChatInput;