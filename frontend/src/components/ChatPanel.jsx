import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Volume2, Loader2, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import ReactMarkdown from 'react-markdown';
import useAnalysisStore from '../store/analysisStore';
import { sendChatMessage } from '../lib/api';
import { speakText, stopSpeaking } from '../lib/utils';

const ChatPanel = () => {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef(null);
  const recognitionRef = useRef(null);
  
  const { chatMessages, addChatMessage, sessionId, analysisData } = useAnalysisStore();

  useEffect(() => {
    // Initialize Web Speech API
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };
      
      recognition.onerror = () => {
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = async () => {
    if (!message.trim() || isSending) return;

    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    addChatMessage(userMessage);
    setMessage('');
    setIsSending(true);

    try {
      const context = analysisData ? {
        location: analysisData.location?.display_name,
        dates: analysisData.dates,
        change_percentage: analysisData.stats?.change_percentage,
      } : null;

      const response = await sendChatMessage(sessionId, userMessage.content, context);

      const aiMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date().toISOString(),
      };

      addChatMessage(aiMessage);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      };
      addChatMessage(errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSpeak = (text) => {
    speakText(text);
  };

  return (
    <div className="h-full flex flex-col glass-card rounded-xl" data-testid="chat-panel">
      {/* Header */}
      <div className="p-4 border-b border-purple-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              GeoLens AI
            </h2>
          </div>
          <Button
            data-testid="new-chat-button"
            size="sm"
            variant="outline"
            className="border-purple-500/30 text-purple-400 hover:bg-purple-600/20"
            onClick={() => {
              if (window.confirm('Start a new chat? Current conversation will be cleared.')) {
                window.location.reload();
              }
            }}
          >
            New Chat
          </Button>
        </div>
        <p className="text-sm text-gray-400 mt-1">Ask me anything about the analysis</p>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 p-4" data-testid="chat-messages">
        {chatMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500 text-center">
            <div>
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Start a conversation about your analysis</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                data-testid={`chat-message-${idx}`}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white'
                      : 'glass border border-purple-500/20 text-gray-200'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="markdown-content">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                      <Button
                        data-testid={`tts-button-${idx}`}
                        size="sm"
                        variant="ghost"
                        className="mt-2 text-purple-400 hover:text-purple-300"
                        onClick={() => handleSpeak(msg.content)}
                      >
                        <Volume2 className="w-4 h-4 mr-1" />
                        Speak
                      </Button>
                    </div>
                  ) : (
                    <p>{msg.content}</p>
                  )}
                </div>
              </div>
            ))}
            {isSending && (
              <div className="flex justify-start" data-testid="chat-loading">
                <div className="glass border border-purple-500/20 rounded-lg p-3">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-purple-500/20">
        <div className="flex gap-2">
          <Input
            data-testid="chat-input"
            type="text"
            placeholder="Ask about vegetation, changes, NDVI..."
            className="flex-1 bg-[rgba(26,26,46,0.5)] border-purple-500/30 text-white"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isSending}
          />
          
          {recognitionRef.current && (
            <Button
              data-testid="voice-input-button"
              size="icon"
              variant="outline"
              className={`border-purple-500/30 ${
                isListening ? 'bg-purple-600 text-white' : 'text-purple-400'
              }`}
              onClick={toggleListening}
            >
              <Mic className="w-5 h-5" />
            </Button>
          )}
          
          <Button
            data-testid="send-message-button"
            size="icon"
            className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white"
            onClick={handleSend}
            disabled={!message.trim() || isSending}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
