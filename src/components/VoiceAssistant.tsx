import { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface VoiceAssistantProps {
  onCommand: (command: string) => void;
  activeSensors: {
    microphone: boolean;
    camera: boolean;
    gps: boolean;
  };
  sensorData: {
    noise: number;
    airQuality: number;
    visualPollution: number;
  };
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
}

export function VoiceAssistant({ onCommand, activeSensors, sensorData, overallRisk }: VoiceAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  // Initialize speech recognition
  const recognition = useCallback(() => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      return recognition;
    }
    return null;
  }, []);

  // Initialize speech synthesis
  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  // Process voice commands
  const processCommand = useCallback((command: string) => {
    const lowerCommand = command.toLowerCase();
    let response = '';

    // Status commands
    if (lowerCommand.includes('status') || lowerCommand.includes('report')) {
      response = `Current risk level is ${overallRisk}. `;
      if (sensorData.airQuality > 150) {
        response += 'Air quality is poor. ';
      }
      if (sensorData.noise > 70) {
        response += 'Noise levels are high. ';
      }
    }

    // Sensor control commands
    else if (lowerCommand.includes('turn on') || lowerCommand.includes('activate')) {
      if (lowerCommand.includes('camera')) {
        onCommand('activate_camera');
        response = 'Activating camera.';
      } else if (lowerCommand.includes('microphone')) {
        onCommand('activate_microphone');
        response = 'Activating microphone.';
      } else if (lowerCommand.includes('gps')) {
        onCommand('activate_gps');
        response = 'Activating GPS.';
      }
    }
    
    // Deactivation commands
    else if (lowerCommand.includes('turn off') || lowerCommand.includes('deactivate')) {
      if (lowerCommand.includes('camera')) {
        onCommand('deactivate_camera');
        response = 'Deactivating camera.';
      } else if (lowerCommand.includes('microphone')) {
        onCommand('deactivate_microphone');
        response = 'Deactivating microphone.';
      } else if (lowerCommand.includes('gps')) {
        onCommand('deactivate_gps');
        response = 'Deactivating GPS.';
      }
    }

    // Help command
    else if (lowerCommand.includes('help') || lowerCommand.includes('what can you do')) {
      response = 'I can help you control sensors, check status, and provide environmental reports. Try saying: status report, activate camera, or turn off microphone.';
    }

    // Unknown command
    else {
      response = 'Sorry, I didn\'t understand that command. Try asking for help to learn what I can do.';
    }

    setFeedback(response);
    speak(response);
  }, [onCommand, overallRisk, sensorData, speak]);

  // Start/stop listening
  const toggleListening = useCallback(() => {
    if (isListening) {
      if (recognition()) {
        recognition().stop();
      }
      setIsListening(false);
    } else {
      const rec = recognition();
      if (rec) {
        rec.onresult = (event: any) => {
          const command = event.results[0][0].transcript;
          setLastCommand(command);
          processCommand(command);
        };
        rec.onend = () => setIsListening(false);
        rec.start();
        setIsListening(true);
      } else {
        setFeedback('Speech recognition is not supported in your browser.');
        speak('Speech recognition is not supported in your browser.');
      }
    }
  }, [isListening, recognition, processCommand, speak]);

  // Stop speaking
  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <Card className="p-4 bg-slate-800/50 border-emerald-500/30 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            onClick={toggleListening}
            variant={isListening ? 'default' : 'outline'}
            className={`${
              isListening
                ? 'bg-emerald-500 hover:bg-emerald-600'
                : 'border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
            size="icon"
          >
            {isListening ? (
              <Mic className="h-5 w-5 animate-pulse" />
            ) : (
              <MicOff className="h-5 w-5" />
            )}
          </Button>
          {isSpeaking && (
            <Button
              onClick={stopSpeaking}
              variant="outline"
              className="border-emerald-500/30 hover:bg-emerald-500/20"
              size="icon"
            >
              {isSpeaking ? (
                <Volume2 className="h-5 w-5 animate-pulse" />
              ) : (
                <VolumeX className="h-5 w-5" />
              )}
            </Button>
          )}
          <div className="flex-1">
            <p className="text-sm text-slate-300">
              {isListening ? 'Listening...' : 'Click microphone to speak'}
            </p>
            {lastCommand && (
              <p className="text-xs text-slate-400">
                Last: "{lastCommand}"
              </p>
            )}
          </div>
        </div>
        <Badge
          variant="outline"
          className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
        >
          Voice Assistant
        </Badge>
      </div>
      {feedback && (
        <p className="mt-2 text-sm text-slate-300 border-t border-emerald-500/20 pt-2">
          {feedback}
        </p>
      )}
    </Card>
  );
}