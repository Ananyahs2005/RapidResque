import { useState, useEffect } from 'react';
import { Ambulance, LogOut, Send, Activity, MapPin, Clock, Video, MessageSquare, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner';
import { User } from '../App';
import { VideoCallInterface } from './VideoCallInterface';

interface AmbulanceDashboardProps {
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
}

interface DoctorMessage {
  id: string;
  patientId: string;
  doctorName: string;
  message: string;
  timestamp: number;
}

export function AmbulanceDashboard({ user, onLogout }: AmbulanceDashboardProps) {
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');
  const [oxygenSaturation, setOxygenSaturation] = useState('');
  const [respiratoryRate, setRespiratoryRate] = useState('');
  const [temperature, setTemperature] = useState('');
  const [consciousness, setConsciousness] = useState('');
  const [eta, setEta] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [destinationHospital, setDestinationHospital] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [priority, setPriority] = useState<'critical' | 'urgent' | 'stable'>('stable');
  const [sentPatients, setSentPatients] = useState<PatientData[]>([]);
  const [doctorMessages, setDoctorMessages] = useState<DoctorMessage[]>([]);
  const [activePatientId, setActivePatientId] = useState<string | null>(null);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [videoCallDoctor, setVideoCallDoctor] = useState<string>('');

  useEffect(() => {
    // Load sent patients from localStorage
    const saved = localStorage.getItem('sentPatients');
    if (saved) {
      setSentPatients(JSON.parse(saved));
    }
  }, []);

  // Poll for doctor messages and video call requests
  useEffect(() => {
    const checkForUpdates = () => {
      // Check for messages from doctor
      if (activePatientId) {
        const saved = localStorage.getItem(`doctor-messages-${activePatientId}`);
        if (saved) {
          const messages: DoctorMessage[] = JSON.parse(saved);
          if (messages.length > doctorMessages.length) {
            toast.success('New message from doctor', {
              description: 'Check the Doctor Instructions panel'
            });
          }
          setDoctorMessages(messages);
        }

        // Check for video call request
        const videoCallRequest = localStorage.getItem(`video-call-request-${activePatientId}`);
        if (videoCallRequest) {
          const request = JSON.parse(videoCallRequest);
          if (request.requestedBy === 'doctor') {
            setVideoCallDoctor(request.doctorName);
            toast.info(`Incoming video call from doctor`, {
  id: `video-call-${activePatientId}`,
  description: 'Click to accept in the Doctor Instructions panel',
  
  
})
           

          }
        }
      }
    };

    checkForUpdates();
    const interval = setInterval(checkForUpdates, 2000);

    window.addEventListener('storage', checkForUpdates);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', checkForUpdates);
    };
  }, [activePatientId, doctorMessages.length]);

  // Set active patient when a patient is sent
  useEffect(() => {
    if (sentPatients.length > 0) {
      const latestPatient = sentPatients[sentPatients.length - 1];
      setActivePatientId(latestPatient.id);
    }
  }, [sentPatients.length]);

  const handleSendToHospital = () => {
    if (!patientName || !chiefComplaint || !destinationHospital) {
      toast.error('Please fill in required fields: Patient Name, Chief Complaint, and Hospital');
      return;
    }

    const patientData: PatientData = {
      id: `patient-${Date.now()}`,
      ambulanceId: user.unitId || '',
      paramedicName: user.name,
      timestamp: Date.now(),
      patientName,
      age,
      gender,
      chiefComplaint,
      heartRate,
      bloodPressure,
      oxygenSaturation,
      respiratoryRate,
      temperature,
      consciousness,
      eta,
      currentLocation,
      destinationHospital,
      additionalNotes,
      priority
    };

    // Save to localStorage (simulating backend)
    const existingPatients = localStorage.getItem('hospitalPatients');
    const patients = existingPatients ? JSON.parse(existingPatients) : [];
    patients.push(patientData);
    localStorage.setItem('hospitalPatients', JSON.stringify(patients));

    // Add to sent patients
    const updatedSent = [...sentPatients, patientData];
    setSentPatients(updatedSent);
    localStorage.setItem('sentPatients', JSON.stringify(updatedSent));

    // Trigger storage event for real-time update
    window.dispatchEvent(new Event('storage'));

    toast.success(`Patient data sent to ${destinationHospital}`);

    // Reset form
    setPatientName('');
    setAge('');
    setGender('');
    setChiefComplaint('');
    setHeartRate('');
    setBloodPressure('');
    setOxygenSaturation('');
    setRespiratoryRate('');
    setTemperature('');
    setConsciousness('');
    setEta('');
    setCurrentLocation('');
    setAdditionalNotes('');
  };

  const acceptVideoCall = () => {
    setIsVideoCallActive(true);
  };

  const endVideoCall = () => {
    if (activePatientId) {
      localStorage.removeItem(`video-call-request-${activePatientId}`);
      window.dispatchEvent(new Event('storage'));
    }
    setIsVideoCallActive(false);
    toast.info('Video call ended');
  };

  const requestVideoCall = () => {
    if (!activePatientId) {
      toast.error('No active patient. Please send patient data first.');
      return;
    }

    localStorage.setItem(`video-call-request-${activePatientId}`, JSON.stringify({
      requestedBy: 'ambulance',
      paramedicName: user.name,
      timestamp: Date.now()
    }));

    window.dispatchEvent(new Event('storage'));
    toast.success('Video call request sent to hospital');
  };

  if (isVideoCallActive && activePatientId) {
    const activePatient = sentPatients.find(p => p.id === activePatientId);
    return (
      <VideoCallInterface
        userType="ambulance"
        userName={user.name}
        remoteName={videoCallDoctor || 'Doctor'}
        patientId={activePatientId}
        onEndCall={endVideoCall}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-red-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Ambulance className="h-8 w-8" />
              <div>
                <h1 className="text-white">Ambulance Dashboard</h1>
                <p className="text-sm text-red-100">Unit: {user.unitId} | {user.name}</p>
              </div>
            </div>
            <Button variant="secondary" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Doctor Instructions Alert */}
        {doctorMessages.length > 0 && (
          <Alert className="border-blue-200 bg-blue-50">
            <Bell className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              You have {doctorMessages.length} message(s) from the doctor. Check below for instructions.
            </AlertDescription>
          </Alert>
        )}

        {/* Video Call Request Alert */}
        {localStorage.getItem(`video-call-request-${activePatientId}`) && (
          <Alert className="border-purple-200 bg-purple-50">
            <Video className="h-4 w-4 text-purple-600" />
            <AlertDescription className="flex items-center justify-between">
              <span className="text-purple-800">
                Incoming video call from {videoCallDoctor}
              </span>
              <Button
                size="sm"
                onClick={acceptVideoCall}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Accept Call
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Current Status */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-600">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="bg-green-600">En Route</Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-600">Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-slate-600" />
                <span>Tracking Active</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-600">Patients Sent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-red-600" />
                <span>{sentPatients.length}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Data Entry Form */}
        <Card className="border-2 border-red-100">
          <CardHeader>
            <CardTitle className="text-red-600">Patient Monitoring & Data Transfer</CardTitle>
            <CardDescription>
              Enter patient vitals and send data to the destination hospital
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Patient Information */}
            <div>
              <h3 className="text-slate-900 mb-4">Patient Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <Input
                    id="patientName"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Years"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select value={priority} onValueChange={(v) => setPriority(v as any)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="stable">Stable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Chief Complaint */}
            <div className="space-y-2">
              <Label htmlFor="chiefComplaint">Chief Complaint *</Label>
              <Textarea
                id="chiefComplaint"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                placeholder="Primary medical concern or symptoms"
                rows={2}
              />
            </div>

            {/* Vital Signs */}
            <div>
              <h3 className="text-slate-900 mb-4">Vital Signs</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                  <Input
                    id="heartRate"
                    value={heartRate}
                    onChange={(e) => setHeartRate(e.target.value)}
                    placeholder="e.g., 80"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodPressure">Blood Pressure (mmHg)</Label>
                  <Input
                    id="bloodPressure"
                    value={bloodPressure}
                    onChange={(e) => setBloodPressure(e.target.value)}
                    placeholder="e.g., 120/80"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="oxygenSaturation">Oxygen Saturation (%)</Label>
                  <Input
                    id="oxygenSaturation"
                    value={oxygenSaturation}
                    onChange={(e) => setOxygenSaturation(e.target.value)}
                    placeholder="e.g., 98"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="respiratoryRate">Respiratory Rate (breaths/min)</Label>
                  <Input
                    id="respiratoryRate"
                    value={respiratoryRate}
                    onChange={(e) => setRespiratoryRate(e.target.value)}
                    placeholder="e.g., 16"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="temperature">Temperature (°F)</Label>
                  <Input
                    id="temperature"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    placeholder="e.g., 98.6"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consciousness">Consciousness Level</Label>
                  <Select value={consciousness} onValueChange={setConsciousness}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alert">Alert</SelectItem>
                      <SelectItem value="verbal">Responds to Verbal</SelectItem>
                      <SelectItem value="pain">Responds to Pain</SelectItem>
                      <SelectItem value="unresponsive">Unresponsive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Transport Information */}
            <div>
              <h3 className="text-slate-900 mb-4">Transport Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currentLocation">Current Location</Label>
                  <Input
                    id="currentLocation"
                    value={currentLocation}
                    onChange={(e) => setCurrentLocation(e.target.value)}
                    placeholder="Street address or landmark"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destinationHospital">Destination Hospital *</Label>
                  <Input
                    id="destinationHospital"
                    value={destinationHospital}
                    onChange={(e) => setDestinationHospital(e.target.value)}
                    placeholder="Hospital name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="eta">Estimated Time of Arrival</Label>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-600" />
                    <Input
                      id="eta"
                      value={eta}
                      onChange={(e) => setEta(e.target.value)}
                      placeholder="e.g., 15 minutes"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label htmlFor="additionalNotes">Additional Notes</Label>
              <Textarea
                id="additionalNotes"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Any additional medical information, treatments administered, or special considerations"
                rows={3}
              />
            </div>

            <Button
              onClick={handleSendToHospital}
              className="w-full bg-red-600 hover:bg-red-700"
              size="lg"
            >
              <Send className="h-4 w-4 mr-2" />
              Send Patient Data to Hospital
            </Button>
          </CardContent>
        </Card>

        {/* Doctor Instructions Panel */}
        {activePatientId && (
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-2 border-green-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-600">
                  <MessageSquare className="h-5 w-5" />
                  Doctor Instructions
                </CardTitle>
                <CardDescription>
                  Real-time guidance from hospital medical staff
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {doctorMessages.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">No instructions yet</p>
                    <p className="text-xs">Messages from doctors will appear here</p>
                  </div>
                ) : (
                  <ScrollArea className="h-64">
                    <div className="space-y-3 pr-4">
                      {doctorMessages.map((msg) => (
                        <div key={msg.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <p className="text-sm text-green-800">Dr. {msg.doctorName}</p>
                            <span className="text-xs text-green-600">
                              {new Date(msg.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
                
                <div className="pt-4 border-t">
                  <Button
                    onClick={requestVideoCall}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Request Video Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transmissions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transmissions</CardTitle>
                <CardDescription>Patient data sent to hospitals</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-80">
                  <div className="space-y-3 pr-4">
                    {sentPatients.slice().reverse().map((patient) => (
                      <div
                        key={patient.id}
                        className={`p-4 border rounded-lg ${
                          patient.id === activePatientId
                            ? 'bg-blue-50 border-blue-300'
                            : 'bg-slate-50'
                        }`}
                        onClick={() => setActivePatientId(patient.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-slate-900">{patient.patientName}</p>
                            <p className="text-sm text-slate-600">{patient.chiefComplaint}</p>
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
                        <div className="text-sm text-slate-600 space-y-1">
                          <p>→ {patient.destinationHospital}</p>
                          <p>Sent: {new Date(patient.timestamp).toLocaleString()}</p>
                        </div>
                        {patient.id === activePatientId && (
                          <Badge className="mt-2 bg-blue-600">Active</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
