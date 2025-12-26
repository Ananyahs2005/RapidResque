import { Ambulance, Hospital, Activity, Shield, Sparkles, Zap, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface LandingPageProps {
  onSelectAmbulance: () => void;
  onSelectHospital: () => void;
}

export function LandingPage({ onSelectAmbulance, onSelectHospital }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative border-b bg-white/70 backdrop-blur-md shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-lg">
              <Activity className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Emergency Medical Response System
              </h1>
              <p className="text-sm bg-gradient-to-r from-slate-600 to-slate-800 bg-clip-text text-transparent">
                ✨ Real-time patient monitoring & hospital communication
              </p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 mb-6">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm text-purple-700">Powered by Advanced Technology</span>
          </div>
          <h2 className="text-slate-900 mb-6 bg-gradient-to-r from-slate-800 via-purple-900 to-slate-800 bg-clip-text text-transparent">
            Bridging Emergency Care with Technology
          </h2>
          <p className="text-slate-700 max-w-3xl mx-auto text-lg leading-relaxed">
            Revolutionizing emergency medical response by providing <span className="text-red-600 font-semibold">real-time patient monitoring</span>,
            seamless communication between ambulances and hospitals, and data-driven decision making
            to <span className="text-purple-600 font-semibold">improve patient survival rates</span>.
          </p>
        </motion.div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Ambulance Login Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="cursor-pointer"
            onClick={onSelectAmbulance}
          >
            <Card className="overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-red-50 via-white to-orange-50 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Image Header */}
              <div className="h-48 overflow-hidden relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1697952431905-9c8d169d9d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBwYXJhbWVkaWMlMjBlbWVyZ2VuY3l8ZW58MXx8fHwxNzYwNjE4NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Ambulance Emergency"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-xl">
                    <Ambulance className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-white">
                    <CardTitle className="text-white mb-1">Ambulance Staff</CardTitle>
                    <p className="text-sm text-red-100">Field Operations</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-6 relative">
                <CardDescription className="text-base text-slate-700">
                  Access patient monitoring and hospital communication
                </CardDescription>
                
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Activity className="h-4 w-4 text-red-600" />
                    </div>
                    Real-time vital signs monitoring
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Zap className="h-4 w-4 text-orange-600" />
                    </div>
                    Send patient data to hospitals
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Activity className="h-4 w-4 text-pink-600" />
                    </div>
                    GPS tracking and ETA updates
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-red-100 to-pink-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Users className="h-4 w-4 text-red-600" />
                    </div>
                    Direct hospital communication
                  </li>
                </ul>
                
                <Button 
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300 text-white border-0"
                  onClick={onSelectAmbulance}
                  size="lg"
                >
                  <Ambulance className="h-5 w-5 mr-2" />
                  Login as Ambulance Staff
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Hospital Login Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="cursor-pointer"
            onClick={onSelectHospital}
          >
            <Card className="overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Image Header */}
              <div className="h-48 overflow-hidden relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1623668164261-6dd8555b661b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGRvY3RvciUyMG1lZGljYWx8ZW58MXx8fHwxNzYwNjE4NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Hospital Medical"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-xl">
                    <Hospital className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-white">
                    <CardTitle className="text-white mb-1">Hospital Staff</CardTitle>
                    <p className="text-sm text-blue-100">Emergency Department</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-6 relative">
                <CardDescription className="text-base text-slate-700">
                  Receive incoming patient data and prepare emergency care
                </CardDescription>
                
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Activity className="h-4 w-4 text-blue-600" />
                    </div>
                    Receive patient alerts in real-time
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-100 to-cyan-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Activity className="h-4 w-4 text-cyan-600" />
                    </div>
                    View vital signs before arrival
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Shield className="h-4 w-4 text-indigo-600" />
                    </div>
                    Prepare emergency resources
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700 group/item">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                      <Zap className="h-4 w-4 text-blue-600" />
                    </div>
                    Track ambulance locations
                  </li>
                </ul>
                
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl transition-all duration-300 text-white border-0"
                  onClick={onSelectHospital}
                  size="lg"
                >
                  <Hospital className="h-5 w-5 mr-2" />
                  Login as Hospital Staff
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <Card className="text-center p-8 border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-2xl transition-all duration-300 group">
            <div className="h-16 w-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-slate-900 mb-3 bg-gradient-to-r from-green-800 to-emerald-800 bg-clip-text text-transparent">
              Secure Data Transfer
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Encrypted communication ensuring patient privacy and data security with enterprise-grade protection
            </p>
          </Card>
          
          <Card className="text-center p-8 border-0 shadow-xl bg-gradient-to-br from-orange-50 to-red-50 hover:shadow-2xl transition-all duration-300 group">
            <div className="h-16 w-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-slate-900 mb-3 bg-gradient-to-r from-orange-800 to-red-800 bg-clip-text text-transparent">
              Real-time Monitoring
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Continuous vital signs tracking and instant alerts for critical changes in patient condition
            </p>
          </Card>
          
          <Card className="text-center p-8 border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-2xl transition-all duration-300 group">
            <div className="h-16 w-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Hospital className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-slate-900 mb-3 bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent">
              Hospital Preparedness
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Advanced notification system for optimal resource allocation and emergency response coordination
            </p>
          </Card>
        </motion.div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
