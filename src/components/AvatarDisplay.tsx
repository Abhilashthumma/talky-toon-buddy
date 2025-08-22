import { useState, useRef, useEffect } from "react";
import botAvatar from "@/assets/bot-avatar.png";

interface AvatarDisplayProps {
  isThinking?: boolean;
  isSpeaking?: boolean;
  videoUrl?: string;
}

const AvatarDisplay = ({ isThinking = false, isSpeaking = false, videoUrl }: AvatarDisplayProps) => {
  const [videoError, setVideoError] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoUrl && videoRef.current) {
      setVideoError(false);
      setShowVideo(true);
      videoRef.current.load();
    }
  }, [videoUrl]);

  const handleVideoError = () => {
    setVideoError(true);
    setShowVideo(false);
  };

  const handleVideoEnded = () => {
    setShowVideo(false);
  };

  return (
    <div className="relative flex items-center justify-center h-full min-h-[300px]">
      {/* Avatar Container */}
      <div 
        className={`
          relative w-48 h-48 rounded-full overflow-hidden
          glass-morphism shadow-avatar
          ${isSpeaking ? 'animate-pulse-glow' : ''}
          ${isThinking ? 'animate-glow' : ''}
          transition-all duration-500
        `}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-avatar opacity-50" />
        
        {/* Avatar Image/Video */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {showVideo && videoUrl && !videoError ? (
            <video
              ref={videoRef}
              className="w-full h-full object-cover rounded-full"
              autoPlay
              muted={false}
              onError={handleVideoError}
              onEnded={handleVideoEnded}
              playsInline
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img 
              src={botAvatar}
              alt="AI Assistant Avatar"
              className="w-40 h-40 object-cover rounded-full animate-float"
            />
          )}
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-2 right-2 z-20">
          {isThinking && (
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.1s]" />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
            </div>
          )}
          {isSpeaking && (
            <div className="w-4 h-4 bg-accent rounded-full animate-ping" />
          )}
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float [animation-delay:0.5s]" />
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent/40 rounded-full animate-float [animation-delay:1s]" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-primary-glow/20 rounded-full animate-float [animation-delay:1.5s]" />
      </div>
    </div>
  );
};

export default AvatarDisplay;