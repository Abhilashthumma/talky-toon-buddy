import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Bot } from "lucide-react";

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  videoUrl?: string;
}

interface ChatHistoryProps {
  messages: ChatMessage[];
  isThinking?: boolean;
}

const ChatHistory = ({ messages, isThinking = false }: ChatHistoryProps) => {
  return (
    <ScrollArea className="flex-1 px-6 py-4">
      <div className="space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-4 ${
              message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            {/* Avatar */}
            <Avatar className={`
              w-10 h-10 border-2 
              ${message.role === 'user' 
                ? 'border-accent/30 bg-accent/10' 
                : 'border-primary/30 bg-gradient-primary'
              }
            `}>
              <AvatarFallback className="bg-transparent">
                {message.role === 'user' ? (
                  <User className="h-5 w-5 text-accent" />
                ) : (
                  <Bot className="h-5 w-5 text-primary-foreground" />
                )}
              </AvatarFallback>
            </Avatar>

            {/* Message Content */}
            <div className={`
              flex-1 max-w-[80%] 
              ${message.role === 'user' ? 'text-right' : 'text-left'}
            `}>
              <div className={`
                inline-block px-4 py-3 rounded-2xl text-sm leading-relaxed
                ${message.role === 'user'
                  ? 'bg-accent/20 text-accent-foreground border border-accent/30'
                  : 'bg-card text-card-foreground border border-border glass-morphism'
                }
              `}>
                {message.content}
              </div>
              <div className={`
                text-xs text-muted-foreground mt-1
                ${message.role === 'user' ? 'text-right' : 'text-left'}
              `}>
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>
          </div>
        ))}

        {/* Thinking Indicator */}
        {isThinking && (
          <div className="flex items-start space-x-4">
            <Avatar className="w-10 h-10 border-2 border-primary/30 bg-gradient-primary">
              <AvatarFallback className="bg-transparent">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 max-w-[80%]">
              <div className="inline-block px-4 py-3 rounded-2xl bg-card text-card-foreground border border-border glass-morphism">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.1s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                  </div>
                  <span className="text-sm text-muted-foreground">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
};

export default ChatHistory;