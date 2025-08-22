import { useState } from "react";
import AvatarDisplay from "@/components/AvatarDisplay";
import ChatHistory, { ChatMessage } from "@/components/ChatHistory";
import ChatInput from "@/components/ChatInput";
import { Button } from "@/components/ui/button";
import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { botService } from "@/services/botService";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      content: "Hello! I'm your AI cartoon bot assistant. Ask me anything and I'll respond with animated video answers!",
      role: "assistant",
      timestamp: new Date()
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string>("");
  const { toast } = useToast();

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsThinking(true);

    try {
      // Generate bot response using the service
      const response = await botService.generateResponse(content);
      
      setIsThinking(false);
      
      if (response.error) {
        toast({
          title: "Error",
          description: response.error,
          variant: "destructive",
        });
      }

      // Add bot response
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: response.text,
        role: "assistant",
        timestamp: new Date(),
        videoUrl: response.videoUrl
      };
      setMessages(prev => [...prev, botMessage]);

      // Play the video if available
      if (response.videoUrl) {
        setIsSpeaking(true);
        setCurrentVideoUrl(response.videoUrl);
        
        // Estimate speaking duration based on text length (rough approximation)
        const estimatedDuration = Math.max(3000, response.text.length * 100);
        setTimeout(() => {
          setIsSpeaking(false);
          setCurrentVideoUrl("");
        }, estimatedDuration);
      }

    } catch (error) {
      setIsThinking(false);
      console.error('Error sending message:', error);
      
      toast({
        title: "Error",
        description: "Failed to process your message. Please try again.",
        variant: "destructive",
      });

      // Add error message
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I encountered an error while processing your request. Please try again.",
        role: "assistant",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Talky Toon Buddy</h1>
              <p className="text-sm text-muted-foreground">AI Cartoon Bot Assistant</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMute}
              className="hover:bg-muted/50"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Avatar Section */}
        <div className="w-1/2 border-r border-border bg-gradient-avatar">
          <div className="h-full flex flex-col">
            {/* Avatar Display */}
            <div className="flex-1 flex items-center justify-center p-8">
              <AvatarDisplay 
                isThinking={isThinking} 
                isSpeaking={isSpeaking}
                videoUrl={currentVideoUrl}
              />
            </div>
            
            {/* Avatar Status */}
            <div className="p-6 border-t border-border/50 bg-card/30 backdrop-blur-sm">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">AI Status</h3>
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className={`flex items-center space-x-2 ${isThinking ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-2 h-2 rounded-full ${isThinking ? 'bg-primary animate-pulse' : 'bg-muted-foreground/50'}`} />
                    <span>Thinking</span>
                  </div>
                  <div className={`flex items-center space-x-2 ${isSpeaking ? 'text-accent' : 'text-muted-foreground'}`}>
                    <div className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-accent animate-pulse' : 'bg-muted-foreground/50'}`} />
                    <span>Speaking</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <div className="w-1/2 flex flex-col">
          <ChatHistory 
            messages={messages} 
            isThinking={isThinking}
          />
          <ChatInput 
            onSendMessage={handleSendMessage}
            isLoading={isThinking}
            placeholder="Ask me anything..."
          />
        </div>
      </div>
    </div>
  );
};

export default Index;