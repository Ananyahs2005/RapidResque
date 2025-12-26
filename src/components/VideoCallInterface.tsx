import { useState, useEffect } from 'react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Maximize2, MessageSquare, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';

interface VideoCallInterfaceProps {
  userType: 'doctor' | 'ambulance';
  userName: string;
  remoteName: string;
  patientId: string;
  onEndCall: () => void;
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: number;
}

export function VideoCallInterface({
  userType,
  userName,
  remoteName,
  patientId,
  onEndCall
}: VideoCallInterfaceProps) {
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [callDuration, setCallDuration] = useState(0);
  const [pulseAnimation, setPulseAnimation] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    const loadMessages = () => {
      const saved = localStorage.getItem(`video-chat-${patientId}`);
      if (saved) {
        setChatMessages(JSON.parse(saved));
      }
    };

    loadMessages();
    const chatInterval = setInterval(loadMessages, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(chatInterval);
    };
  }, [patientId]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: userName,
      message: chatMessage,
      timestamp: Date.now()
    };

    const updated = [...chatMessages, newMessage];
    setChatMessages(updated);
    localStorage.setItem(`video-chat-${patientId}`, JSON.stringify(updated));
    setChatMessage('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-50 flex flex-col"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800/90 to-slate-900/90 backdrop-blur-md text-white px-6 py-4 flex items-center justify-between border-b border-slate-700/50 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className={`h-3 w-3 rounded-full bg-green-500 ${pulseAnimation ? 'animate-pulse' : ''}`}></div>
            <div className="absolute inset-0 h-3 w-3 rounded-full bg-green-500 animate-ping opacity-75"></div>
          </div>
          <div>
            <h3 className="text-white">Video Consultation</h3>
            <p className="text-sm bg-gradient-to-r from-green-300 to-cyan-300 bg-clip-text text-transparent">
              {remoteName} • {formatDuration(callDuration)}
            </p>
          </div>
        </div>
        <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 border-0 shadow-lg">
          ● Connected
        </Badge>
      </div>

      {/* Video Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Remote Video (Doctor or Ambulance) */}
        <div className={`${showChat ? 'lg:col-span-2' : 'lg:col-span-3'} relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50`}>
          {/* Simulated video background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center mb-6 mx-auto shadow-2xl ring-4 ring-white/20">
                <span className="text-white text-5xl">{remoteName.charAt(0)}</span>
              </div>
              <p className="text-white text-2xl mb-2">{remoteName}</p>
              <p className="text-sm bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                {userType === 'doctor' ? '🚑 Ambulance Staff' : '⚕️ Doctor'}
              </p>
            </motion.div>
          </div>
          
          {/* Video overlay info */}
          <div className="absolute top-6 left-6 flex gap-3">
            <Badge variant="secondary" className="bg-slate-900/80 backdrop-blur-sm border-slate-700 shadow-lg">
              {userType === 'doctor' ? '📹 Ambulance Feed' : '📹 Doctor Feed'}
            </Badge>
            <Badge variant="secondary" className="bg-blue-900/80 backdrop-blur-sm border-blue-700 text-blue-100 shadow-lg">
              HD Quality
            </Badge>
          </div>

          {/* Connection quality indicator */}
          <div className="absolute top-6 right-6">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700">
              <div className="flex gap-1">
                <div className="w-1 h-3 bg-green-500 rounded-full"></div>
                <div className="w-1 h-4 bg-green-500 rounded-full"></div>
                <div className="w-1 h-5 bg-green-500 rounded-full"></div>
                <div className="w-1 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-xs text-green-400">Excellent</span>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-1"
            >
              <Card className="h-full bg-slate-800/50 backdrop-blur-md border-slate-700/50 shadow-2xl">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-white flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      Chat
                    </h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowChat(false)}
                      className="text-slate-400 hover:text-white hover:bg-slate-700/50"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <ScrollArea className="flex-1 mb-4 pr-4">
                    <div className="space-y-3">
                      {chatMessages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`${
                            msg.sender === userName
                              ? 'ml-auto bg-gradient-to-r from-blue-600 to-purple-600'
                              : 'mr-auto bg-slate-700'
                          } max-w-[80%] p-3 rounded-xl shadow-lg`}
                        >
                          <p className="text-xs text-slate-300 mb-1">{msg.sender}</p>
                          <p className="text-sm text-white">{msg.message}</p>
                        </motion.div>
                      ))}
                    </div>
                  </ScrollArea>
                  
                  <div className="flex gap-2">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                      placeholder="Type message..."
                      className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
                    />
                    <Button 
                      onClick={sendChatMessage} 
                      size="sm"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0"
                    >
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Self Video (Picture-in-Picture) */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="absolute bottom-32 right-8 w-56 h-40 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-600/50 ring-4 ring-white/10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-teal-900/20 to-cyan-900/20"></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 via-teal-500 to-cyan-500 flex items-center justify-center mx-auto shadow-xl ring-2 ring-white/30">
              <span className="text-white text-2xl">{userName.charAt(0)}</span>
            </div>
            <p className="text-xs text-white mt-3">You</p>
          </div>
        </div>
        
        {!videoEnabled && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
            <VideoOff className="h-10 w-10 text-white" />
          </div>
        )}
        
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="text-xs bg-slate-900/80 backdrop-blur-sm border-slate-700">
            {userType === 'doctor' ? '⚕️ You (Doctor)' : '🚑 You (Paramedic)'}
          </Badge>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="bg-gradient-to-r from-slate-800/90 to-slate-900/90 backdrop-blur-md px-6 py-6 border-t border-slate-700/50">
        <div className="flex items-center justify-center gap-4">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={audioEnabled ? 'secondary' : 'destructive'}
              size="lg"
              className={`rounded-full h-16 w-16 shadow-xl ${
                audioEnabled 
                  ? 'bg-slate-700 hover:bg-slate-600 border-slate-600' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
              onClick={() => setAudioEnabled(!audioEnabled)}
            >
              {audioEnabled ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={videoEnabled ? 'secondary' : 'destructive'}
              size="lg"
              className={`rounded-full h-16 w-16 shadow-xl ${
                videoEnabled 
                  ? 'bg-slate-700 hover:bg-slate-600 border-slate-600' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
              onClick={() => setVideoEnabled(!videoEnabled)}
            >
              {videoEnabled ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="destructive"
              size="lg"
              className="rounded-full h-16 w-16 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-xl border-0"
              onClick={onEndCall}
            >
              <PhoneOff className="h-6 w-6" />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="secondary"
              size="lg"
              className={`rounded-full h-16 w-16 shadow-xl ${
                showChat 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0' 
                  : 'bg-slate-700 hover:bg-slate-600 border-slate-600'
              }`}
              onClick={() => setShowChat(!showChat)}
            >
              <MessageSquare className="h-6 w-6" />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="secondary"
              size="lg"
              className="rounded-full h-16 w-16 bg-slate-700 hover:bg-slate-600 border-slate-600 shadow-xl"
            >
              <Maximize2 className="h-6 w-6" />
            </Button>
          </motion.div>
        </div>
        
        <div className="text-center mt-4">
          <p className="text-sm text-slate-400">
            🔒 End-to-end encrypted connection
          </p>
        </div>
      </div>
    </motion.div>
  );
}
