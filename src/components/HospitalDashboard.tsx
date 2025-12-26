import { useState, useEffect } from 'react';
import { Hospital, LogOut, AlertTriangle, Activity, Clock, Users, CheckCircle2, Video, MessageSquare, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { toast } from 'sonner';
import { User } from '../App';
import { VideoCallInterface } from './VideoCallInterface';

interface HospitalDashboardProps {
  user: User;
  onLogout: () => void;
}

interface PatientData {
  id: string;
  ambulanceId: string;
  paramedicName: string;
  timestamp: number;
  patientName: string;
  age: string;
  gender: string;
  chiefComplaint: string;
  heartRate: string;
  bloodPressure: string;
  oxygenSaturation: string;
  respiratoryRate: string;
  temperature: string;
  consciousness: string;
  eta: string;
  currentLocation: string;
  destinationHospital: string;
  additionalNotes: string;
  priority: 'critical' | 'urgent' | 'stable';
  status?: 'incoming' | 'arrived' | 'treated';
}

interface DoctorMessage {
  id: string;
  patientId: string;
  doctorName: string;
  message: string;
  timestamp: number;
}

export function HospitalDashboard({ user, onLogout }: HospitalDashboardProps) {
  const [incomingPatients, setIncomingPatients] = useState<PatientData[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<PatientData | null>(null);
  const [doctorInstructions, setDoctorInstructions] = useState('');
  const [sentMessages, setSentMessages] = useState<DoctorMessage[]>([]);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);

  // Poll for new patients
  useEffect(() => {
    const loadPatients = () => {
      const saved = localStorage.getItem('hospitalPatients');
      if (saved) {
        const patients: PatientData[] = JSON.parse(saved);
        // Add status if not present
        const patientsWithStatus = patients.map(p => ({
          ...p,
          status: p.status || 'incoming'
        }));
        setIncomingPatients(patientsWithStatus);
        
        // Check for new patients
        const hospitalSpecificPatients = patientsWithStatus.filter(
          p => p.destinationHospital.toLowerCase().includes(user.hospitalName?.toLowerCase() || '')
        );
        
        if (hospitalSpecificPatients.length > incomingPatients.length) {
          toast.success('New patient alert received!', {
            description: 'Check incoming patients tab'
          });
        }
      }
    };

    loadPatients();
    const interval = setInterval(loadPatients, 2000); // Poll every 2 seconds

    // Listen for storage events (real-time updates)
    window.addEventListener('storage', loadPatients);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', loadPatients);
    };
  }, [incomingPatients.length, user.hospitalName]);

  // Load sent messages
  useEffect(() => {
    if (selectedPatient) {
      const saved = localStorage.getItem(`doctor-messages-${selectedPatient.id}`);
      if (saved) {
        setSentMessages(JSON.parse(saved));
      } else {
        setSentMessages([]);
      }
    }
  }, [selectedPatient]);

  const updatePatientStatus = (patientId: string, newStatus: 'incoming' | 'arrived' | 'treated') => {
    const updated = incomingPatients.map(p =>
      p.id === patientId ? { ...p, status: newStatus } : p
    );
    setIncomingPatients(updated);
    localStorage.setItem('hospitalPatients', JSON.stringify(updated));
    toast.success(`Patient status updated to ${newStatus}`);
  };

  const sendInstructionsToAmbulance = () => {
    if (!doctorInstructions.trim() || !selectedPatient) {
      toast.error('Please enter instructions');
      return;
    }

    const message: DoctorMessage = {
      id: `msg-${Date.now()}`,
      patientId: selectedPatient.id,
      doctorName: user.name,
      message: doctorInstructions,
      timestamp: Date.now()
    };

    const updated = [...sentMessages, message];
    setSentMessages(updated);
    localStorage.setItem(`doctor-messages-${selectedPatient.id}`, JSON.stringify(updated));
    
    // Trigger event for ambulance to receive
    window.dispatchEvent(new Event('storage'));
    
    toast.success('Instructions sent to ambulance');
    setDoctorInstructions('');
  };

  const initiateVideoCall = () => {
    if (!selectedPatient) return;
    
    // Set video call request in localStorage
    localStorage.setItem(`video-call-request-${selectedPatient.id}`, JSON.stringify({
      requestedBy: 'doctor',
      doctorName: user.name,
      timestamp: Date.now()
    }));
    
    window.dispatchEvent(new Event('storage'));
    setIsVideoCallActive(true);
    toast.success('Video call initiated');
  };

  const endVideoCall = () => {
    if (selectedPatient) {
      localStorage.removeItem(`video-call-request-${selectedPatient.id}`);
      window.dispatchEvent(new Event('storage'));
    }
    setIsVideoCallActive(false);
    toast.info('Video call ended');
  };

  const criticalPatients = incomingPatients.filter(p => p.priority === 'critical' && p.status === 'incoming');
  const urgentPatients = incomingPatients.filter(p => p.priority === 'urgent' && p.status === 'incoming');
  const arrivedPatients = incomingPatients.filter(p => p.status === 'arrived');
  const treatedPatients = incomingPatients.filter(p => p.status === 'treated');

  const getTimeAgo = (timestamp: number) => {
    const minutes = Math.floor((Date.now() - timestamp) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  const PatientCard = ({ patient }: { patient: PatientData }) => (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        selectedPatient?.id === patient.id ? 'border-2 border-blue-600' : ''
      }`}
      onClick={() => setSelectedPatient(patient)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-slate-900">{patient.patientName}</CardTitle>
            <CardDescription>
              {patient.age && `${patient.age} yrs`} {patient.gender && `• ${patient.gender}`}
            </CardDescription>
          </div>
          <Badge
            className={
              patient.priority === 'critical'
                ? 'bg-red-600'
                : patient.priority === 'urgent'
                ? 'bg-orange-600'
                : 'bg-green-600'
            }
          >
            {patient.priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-slate-700">{patient.chiefComplaint}</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1">
            <Activity className="h-3 w-3" />
            {patient.heartRate ? `HR: ${patient.heartRate}` : 'HR: N/A'}
          </span>
          {patient.oxygenSaturation && (
            <span>SpO2: {patient.oxygenSaturation}%</span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Clock className="h-3 w-3" />
          <span>ETA: {patient.eta || 'Unknown'}</span>
        </div>
        <div className="text-xs text-slate-500">
          From: {patient.ambulanceId} • {getTimeAgo(patient.timestamp)}
        </div>
      </CardContent>
    </Card>
  );

  if (isVideoCallActive && selectedPatient) {
    return (
      <VideoCallInterface
        userType="doctor"
        userName={user.name}
        remoteName={selectedPatient.paramedicName}
        patientId={selectedPatient.id}
        onEndCall={endVideoCall}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Hospital className="h-8 w-8" />
              <div>
                <h1 className="text-white">Hospital Emergency Dashboard</h1>
                <p className="text-sm text-blue-100">{user.hospitalName} | {user.name}</p>
              </div>
            </div>
            <Button variant="secondary" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Panel - Patient List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Statistics */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-red-600 mb-1">{criticalPatients.length}</div>
                    <p className="text-xs text-slate-600">Critical</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-orange-600 mb-1">{urgentPatients.length}</div>
                    <p className="text-xs text-slate-600">Urgent</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-blue-600 mb-1">{arrivedPatients.length}</div>
                    <p className="text-xs text-slate-600">Arrived</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-slate-900 mb-1">{incomingPatients.length}</div>
                    <p className="text-xs text-slate-600">Total</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Patient Tabs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Patient Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="incoming">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="incoming">
                      Incoming ({incomingPatients.filter(p => p.status === 'incoming').length})
                    </TabsTrigger>
                    <TabsTrigger value="arrived">
                      Arrived ({arrivedPatients.length})
                    </TabsTrigger>
                    <TabsTrigger value="treated">
                      Treated ({treatedPatients.length})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="incoming" className="mt-4">
                    <ScrollArea className="h-[500px] pr-4">
                      <div className="space-y-3">
                        {incomingPatients.filter(p => p.status === 'incoming').length === 0 ? (
                          <div className="text-center py-12 text-slate-500">
                            <Activity className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p>No incoming patients</p>
                          </div>
                        ) : (
                          incomingPatients
                            .filter(p => p.status === 'incoming')
                            .sort((a, b) => {
                              const priorityOrder = { critical: 0, urgent: 1, stable: 2 };
                              return priorityOrder[a.priority] - priorityOrder[b.priority];
                            })
                            .map(patient => <PatientCard key={patient.id} patient={patient} />)
                        )}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="arrived" className="mt-4">
                    <ScrollArea className="h-[500px] pr-4">
                      <div className="space-y-3">
                        {arrivedPatients.length === 0 ? (
                          <div className="text-center py-12 text-slate-500">
                            <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p>No arrived patients</p>
                          </div>
                        ) : (
                          arrivedPatients.map(patient => <PatientCard key={patient.id} patient={patient} />)
                        )}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="treated" className="mt-4">
                    <ScrollArea className="h-[500px] pr-4">
                      <div className="space-y-3">
                        {treatedPatients.length === 0 ? (
                          <div className="text-center py-12 text-slate-500">
                            <Hospital className="h-12 w-12 mx-auto mb-3 opacity-20" />
                            <p>No treated patients</p>
                          </div>
                        ) : (
                          treatedPatients.map(patient => <PatientCard key={patient.id} patient={patient} />)
                        )}
                      </div>
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Patient Details */}
          <div className="space-y-4">
            {selectedPatient ? (
              <>
                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle>Patient Details</CardTitle>
                    <CardDescription>{selectedPatient.patientName}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Demographics */}
                    <div>
                      <h4 className="text-sm text-slate-900 mb-2">Demographics</h4>
                      <div className="space-y-1 text-sm">
                        {selectedPatient.age && <p>Age: {selectedPatient.age} years</p>}
                        {selectedPatient.gender && <p>Gender: {selectedPatient.gender}</p>}
                      </div>
                    </div>

                    {/* Chief Complaint */}
                    <div>
                      <h4 className="text-sm text-slate-900 mb-2">Chief Complaint</h4>
                      <p className="text-sm text-slate-700">{selectedPatient.chiefComplaint}</p>
                    </div>

                    {/* Vital Signs */}
                    <div>
                      <h4 className="text-sm text-slate-900 mb-2">Vital Signs</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {selectedPatient.heartRate && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">Heart Rate</p>
                            <p>{selectedPatient.heartRate} bpm</p>
                          </div>
                        )}
                        {selectedPatient.bloodPressure && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">Blood Pressure</p>
                            <p>{selectedPatient.bloodPressure}</p>
                          </div>
                        )}
                        {selectedPatient.oxygenSaturation && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">SpO2</p>
                            <p>{selectedPatient.oxygenSaturation}%</p>
                          </div>
                        )}
                        {selectedPatient.respiratoryRate && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">Resp. Rate</p>
                            <p>{selectedPatient.respiratoryRate}/min</p>
                          </div>
                        )}
                        {selectedPatient.temperature && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">Temperature</p>
                            <p>{selectedPatient.temperature}°F</p>
                          </div>
                        )}
                        {selectedPatient.consciousness && (
                          <div className="p-2 bg-slate-50 rounded">
                            <p className="text-xs text-slate-600">Consciousness</p>
                            <p>{selectedPatient.consciousness}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Transport Info */}
                    <div>
                      <h4 className="text-sm text-slate-900 mb-2">Transport Information</h4>
                      <div className="space-y-1 text-sm">
                        <p>Ambulance: {selectedPatient.ambulanceId}</p>
                        <p>Paramedic: {selectedPatient.paramedicName}</p>
                        {selectedPatient.currentLocation && (
                          <p>Location: {selectedPatient.currentLocation}</p>
                        )}
                        {selectedPatient.eta && <p>ETA: {selectedPatient.eta}</p>}
                      </div>
                    </div>

                    {/* Additional Notes */}
                    {selectedPatient.additionalNotes && (
                      <div>
                        <h4 className="text-sm text-slate-900 mb-2">Additional Notes</h4>
                        <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded">
                          {selectedPatient.additionalNotes}
                        </p>
                      </div>
                    )}

                    {/* Doctor Communication */}
                    <div className="pt-4 border-t space-y-4">
                      <div>
                        <h4 className="text-sm text-slate-900 mb-3 flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Send Instructions to Ambulance
                        </h4>
                        <div className="space-y-2">
                          <Textarea
                            value={doctorInstructions}
                            onChange={(e) => setDoctorInstructions(e.target.value)}
                            placeholder="Provide medical instructions, treatment protocols, or guidance to the ambulance staff..."
                            rows={3}
                            className="text-sm"
                          />
                          <Button
                            onClick={sendInstructionsToAmbulance}
                            className="w-full bg-green-600 hover:bg-green-700"
                            size="sm"
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Send Instructions
                          </Button>
                        </div>
                      </div>

                      {/* Sent Messages History */}
                      {sentMessages.length > 0 && (
                        <div>
                          <h4 className="text-sm text-slate-900 mb-2">Sent Messages</h4>
                          <ScrollArea className="h-32 rounded border bg-slate-50 p-2">
                            <div className="space-y-2">
                              {sentMessages.map((msg) => (
                                <div key={msg.id} className="text-xs bg-white p-2 rounded border">
                                  <p className="text-slate-700">{msg.message}</p>
                                  <p className="text-slate-500 mt-1">
                                    {new Date(msg.timestamp).toLocaleTimeString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </ScrollArea>
                        </div>
                      )}

                      <Separator />

                      {/* Video Call */}
                      <div>
                        <Button
                          onClick={initiateVideoCall}
                          className="w-full bg-purple-600 hover:bg-purple-700"
                        >
                          <Video className="h-4 w-4 mr-2" />
                          Start Video Consultation
                        </Button>
                      </div>

                      <Separator />

                      {/* Status Actions */}
                      <div>
                        <h4 className="text-sm text-slate-900 mb-2">Update Patient Status</h4>
                        <div className="flex flex-col gap-2">
                          {selectedPatient.status === 'incoming' && (
                            <Button
                              onClick={() => updatePatientStatus(selectedPatient.id, 'arrived')}
                              className="w-full bg-blue-600 hover:bg-blue-700"
                            >
                              Mark as Arrived
                            </Button>
                          )}
                          {selectedPatient.status === 'arrived' && (
                            <Button
                              onClick={() => updatePatientStatus(selectedPatient.id, 'treated')}
                              className="w-full bg-green-600 hover:bg-green-700"
                            >
                              Mark as Treated
                            </Button>
                          )}
                          {selectedPatient.status === 'treated' && (
                            <div className="text-center py-4">
                              <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                              <p className="text-sm text-green-600">Patient Treated</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="pt-12 pb-12 text-center">
                  <Activity className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                  <p className="text-slate-500">Select a patient to view details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
