import { useState } from 'react';
import { Hospital, ArrowLeft, Lock, User as UserIcon, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { User } from '../App';

interface HospitalLoginProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

export function HospitalLogin({ onLogin, onBack }: HospitalLoginProps) {
  const [hospitalId, setHospitalId] = useState('');
  const [password, setPassword] = useState('');
  const [staffName, setStaffName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!hospitalId || !password || !staffName) {
      setError('Please fill in all fields');
      return;
    }

    const user: User = {
      id: `hosp-${Date.now()}`,
      name: staffName,
      type: 'hospital',
      hospitalName: hospitalId
    };

    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-indigo-100 relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-5xl relative">
        <Button
          variant="ghost"
          className="mb-6 hover:bg-white/50 backdrop-blur-sm"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side - Image and Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block"
          >
            <Card className="h-full border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 text-white">
              <div className="relative h-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1623668164261-6dd8555b661b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGRvY3RvciUyMG1lZGljYWx8ZW58MXx8fHwxNzYwNjE4NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Hospital"
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div>
                    <div className="h-16 w-16 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center mb-6 shadow-lg">
                      <Hospital className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-white mb-4">Hospital Emergency Portal</h2>
                    <p className="text-white/95 text-lg">
                      Access incoming patient data, coordinate emergency response, and manage hospital resources efficiently.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 text-white/95">
                      <Shield className="h-5 w-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">HIPAA Compliant</p>
                        <p className="text-sm text-white/90">Secure patient data handling</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-white/95">
                      <Hospital className="h-5 w-5 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Emergency Department</p>
                        <p className="text-sm text-white/90">Real-time patient queue</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
              <CardHeader className="text-center space-y-4 pb-8">
                <div className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-xl">
                  <Hospital className="h-10 w-10 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent text-3xl">
                    Hospital Login
                  </CardTitle>
                  <CardDescription className="text-base mt-2">
                    Access the emergency department dashboard and patient alerts
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalId" className="text-slate-700">Hospital Name / ID</Label>
                    <div className="relative">
                      <Hospital className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        id="hospitalId"
                        placeholder="e.g., City General Hospital"
                        value={hospitalId}
                        onChange={(e) => setHospitalId(e.target.value)}
                        className="pl-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="staffName" className="text-slate-700">Staff Name</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        id="staffName"
                        placeholder="Your full name"
                        value={staffName}
                        onChange={(e) => setStaffName(e.target.value)}
                        className="pl-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-700">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 h-12"
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
                    >
                      {error}
                    </motion.div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    size="lg"
                  >
                    <Shield className="h-5 w-5 mr-2" />
                    Login to Hospital System
                  </Button>

                  <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
                    <p className="text-sm text-blue-800">
                      <strong>💡 Demo Mode:</strong> Use any credentials to login
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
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
      `}</style>
    </div>
  );
}
