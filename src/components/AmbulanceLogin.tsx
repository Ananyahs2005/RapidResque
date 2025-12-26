import { useState } from "react";
import { Ambulance, ArrowLeft, Lock, User as UserIcon, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { User } from "../App";
import { apiFetch } from "../lib/api";

interface AmbulanceLoginProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

export function AmbulanceLogin({ onLogin, onBack }: AmbulanceLoginProps) {
  const [unitId, setUnitId] = useState("");
  const [password, setPassword] = useState("");
  const [paramedic, setParamedic] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!unitId || !password) {
      setError("Unit ID and Password are required");
      return;
    }

    setLoading(true);

    try {
      const data = await apiFetch("api/ambulance/login", {
        skipAuth: true,
        method: "POST",
        body: JSON.stringify({ unitId, password }),
      });

      if (data?.token) {
        try {
          localStorage.setItem("authToken", data.token);
        } catch {}
      }

      if (paramedic) {
        localStorage.setItem("paramedicName", paramedic);
      }

      const user: User = {
        id: data.user?._id || `amb-${Date.now()}`,
        name: paramedic || "Ambulance Staff",
        type: "ambulance",
        unitId: unitId,
      };

      onLogin(user);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Network error, please try again";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-50 to-pink-100 relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      <div className="w-full max-w-5xl relative">
        <Button variant="ghost" className="mb-6 hover:bg-white/50 backdrop-blur-sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LEFT SIDE */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="hidden md:block">
            <Card className="h-full border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-red-400 via-orange-400 to-pink-400 text-white">
              <div className="relative h-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1697952431905-9c8d169d9d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Ambulance"
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div>
                    <div className="h-16 w-16 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center mb-6 shadow-lg">
                      <Ambulance className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-white mb-4">Ambulance Response Portal</h2>
                    <p className="text-white/95 text-lg">
                      Access real-time patient monitoring, hospital communication, and emergency response coordination.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
              <CardHeader className="text-center space-y-4 pb-8">
                <div className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-xl">
                  <Ambulance className="h-10 w-10 text-white" />
                </div>
                <div>
                  <CardTitle className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent text-3xl">
                    Ambulance Login
                  </CardTitle>
                  <CardDescription className="text-base mt-2">
                    Enter your credentials to access the emergency system
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="unitId" className="text-slate-700">Ambulance Unit ID</Label>
                    <div className="relative">
                      <Ambulance className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        id="unitId"
                        placeholder="e.g., AMB-101"
                        value={unitId}
                        onChange={(e) => setUnitId(e.target.value)}
                        className="pl-11 h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paramedic" className="text-slate-700">Paramedic Name</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        id="paramedic"
                        placeholder="Your full name"
                        value={paramedic}
                        onChange={(e) => setParamedic(e.target.value)}
                        className="pl-11 h-12"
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
                        className="pl-11 h-12"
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
                    disabled={loading}
                    className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-600 text-white"
                  >
                    <Shield className="h-5 w-5 mr-2" />
                    {loading ? "Logging in..." : "Login to Ambulance System"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%,100%{transform:translate(0,0) scale(1)}
          33%{transform:translate(30px,-50px) scale(1.1)}
          66%{transform:translate(-20px,20px) scale(0.9)}
        }
        .animate-blob{animation:blob 7s infinite}
        .animation-delay-2000{animation-delay:2s}
      `}</style>
    </div>
  );
}
