import { supabase } from '@/integrations/supabase/client';

export interface BotResponse {
  text: string;
  audioUrl?: string;
  videoUrl?: string;
  error?: string;
}

export class BotService {
  private static instance: BotService;

  private constructor() {
    // No need to store API keys in frontend anymore
  }

  public static getInstance(): BotService {
    if (!BotService.instance) {
      BotService.instance = new BotService();
    }
    return BotService.instance;
  }

  async generateResponse(userMessage: string): Promise<BotResponse> {
    try {
      // Step 1: Generate AI response using Supabase function
      const aiResponse = await this.callOpenAI(userMessage);
      
      if (!aiResponse) {
        throw new Error('Failed to generate AI response');
      }

      // Step 2: Convert text to speech
      const audioResult = await this.textToSpeech(aiResponse);
      
      if (!audioResult.audioContent) {
        throw new Error('Failed to generate speech');
      }

      // Step 3: Create audio blob and upload
      const audioBlob = this.base64ToBlob(audioResult.audioContent, 'audio/mpeg');
      const audioUrl = await this.uploadAudio(audioBlob);

      // Step 4: Generate animated avatar
      const animationResult = await this.animateAvatar(audioUrl);
      
      if (!animationResult.id) {
        throw new Error('Failed to start avatar animation');
      }

      // Step 5: Poll for animation completion
      const videoUrl = await this.waitForAnimation(animationResult.id);

      return {
        text: aiResponse,
        audioUrl,
        videoUrl,
      };
    } catch (error) {
      console.error('Error in generateResponse:', error);
      return {
        text: "I'm sorry, I encountered an error while processing your request. Please try again.",
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private async callOpenAI(message: string): Promise<string> {
    const { data, error } = await supabase.functions.invoke('generate-response', {
      body: { 
        message,
        systemPrompt: 'You are a friendly AI cartoon bot assistant. Keep your responses conversational, helpful, and engaging. Limit responses to 2-3 sentences for better speech synthesis.'
      },
    });

    if (error) {
      throw new Error(`AI response error: ${error.message}`);
    }

    return data.response || '';
  }

  private async textToSpeech(text: string): Promise<{ audioContent: string }> {
    const { data, error } = await supabase.functions.invoke('text-to-speech', {
      body: { text, voice: 'Aria' },
    });

    if (error) {
      throw new Error(`TTS error: ${error.message}`);
    }

    return data;
  }

  private async animateAvatar(audioUrl: string): Promise<{ id: string }> {
    const { data, error } = await supabase.functions.invoke('animate-avatar', {
      body: { 
        audioUrl,
        imageUrl: 'https://create-images-results.d-id.com/api_docs/assets/noelle.jpeg'
      },
    } );

    if (error) {
      throw new Error(`Animation error: ${error.message}`);
    }

    return data;
  }

  private async waitForAnimation(animationId: string, maxAttempts = 30): Promise<string> {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const { data, error } = await supabase.functions.invoke('check-animation-status', {
        body: { animationId },
      });

      if (error) {
        throw new Error(`Status check error: ${error.message}`);
      }

      if (data.status === 'done' && data.result_url) {
        return data.result_url;
      }

      if (data.status === 'error') {
        throw new Error(`Animation failed: ${data.error || 'Unknown error'}`);
      }

      // Wait 2 seconds before next check
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    throw new Error('Animation timeout - taking too long to complete');
  }

  private base64ToBlob(base64: string, mimeType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  private async uploadAudio(audioBlob: Blob): Promise<string> {
    const fileName = `audio_${Date.now()}.mp3`;
    
    const { data, error } = await supabase.storage
      .from('audio')
      .upload(fileName, audioBlob, {
        contentType: 'audio/mpeg',
      });

    if (error) {
      throw new Error(`Audio upload error: ${error.message}`);
    }

    const { data: urlData } = supabase.storage
      .from('audio')
      .getPublicUrl(data.path);

    return urlData.publicUrl;
  }
}

export const botService = BotService.getInstance();
