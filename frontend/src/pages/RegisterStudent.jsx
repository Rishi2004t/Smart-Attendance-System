import { useState, useRef } from "react";
import { Camera, Save, User, Hash, FileImage, Play, Square } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import CardContainer from "../components/ui/CardContainer";
import Button from "../components/ui/Button";
import CameraView from "../components/CameraView";
import { registerStudent } from "../services/api";

const INITIAL_FORM = { name: "", studentId: "" };

export default function RegisterStudent() {
  const [form, setForm]           = useState(INITIAL_FORM);
  const [imageSrc, setImageSrc]   = useState(null);
  const [status, setStatus]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [isCapturing, setIsCapturing]   = useState(false);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleCapture() {
    if (!videoRef.current) return;
    
    setIsCapturing(true);
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw current video frame to canvas
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert to base64
    const base64Image = canvas.toDataURL('image/jpeg', 0.8);
    setImageSrc(base64Image);
    setStatus(null);

    // End animation after a short delay
    setTimeout(() => setIsCapturing(false), 300);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.studentId.trim()) {
      setStatus({ type: "error", msg: "Please fill in all fields." });
      return;
    }

    if (!imageSrc) {
      setStatus({ type: "error", msg: "Please capture a face image." });
      return;
    }

    try {
      setLoading(true);
      const result = await registerStudent({
        name: form.name.trim(),
        student_id: form.studentId.trim(),
        image: imageSrc // Sending base64 image
      });

      if (result.success) {
        setStatus({ type: "success", msg: result.message });
        setForm(INITIAL_FORM);
        setImageSrc(null);
        setCameraActive(false);
      } else {
        setStatus({ type: "error", msg: result.message });
      }
    } catch (error) {
      setStatus({ 
        type: "error", 
        msg: typeof error === 'object' ? error.message : error 
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Register New Student" 
        description="Add a student profile and face biometrics to the system."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Form & Camera */}
        <div className="space-y-6">
          <CardContainer title="Biometric Capture" icon={Camera}>
            <div className="relative">
              <CameraView 
                isActive={cameraActive} 
                videoRef={videoRef}
                className={isCapturing ? "animate-[flash_0.3s_ease-out]" : ""}
              />
              
              <div className="mt-4 flex items-center gap-3">
                <Button 
                  type="button" 
                  variant={cameraActive ? "danger" : "primary"} 
                  icon={cameraActive ? Square : Play} 
                  onClick={() => setCameraActive(!cameraActive)}
                  className="flex-1"
                >
                  {cameraActive ? "Stop Camera" : "Start Camera"}
                </Button>
                
                <Button 
                  type="button" 
                  variant="secondary" 
                  icon={Camera} 
                  onClick={handleCapture}
                  disabled={!cameraActive}
                  className="flex-1"
                >
                  Capture Frame
                </Button>
              </div>
            </div>
          </CardContainer>

          <CardContainer title="Student Details" icon={User}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg bg-surface/50 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="e.g. Aarav Sharma"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="studentId" className="block text-sm font-medium text-slate-400 mb-1">
                  Student Enrollment ID
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Hash className="w-5 h-5" />
                  </div>
                  <input
                    id="studentId"
                    name="studentId"
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg bg-surface/50 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors uppercase"
                    placeholder="e.g. STU006"
                    value={form.studentId}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" icon={Save} isLoading={loading} className="w-full">
                Save Profile
              </Button>

              {status && (
                <div className={`p-4 rounded-lg flex items-start gap-3 border ${
                  status.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : 'bg-red-500/10 border-red-500/20 text-red-400'
                }`}>
                  <div className="text-sm font-medium">{status.msg}</div>
                </div>
              )}
            </form>
          </CardContainer>
        </div>

        {/* Right Column: Preview */}
        <div className="space-y-6">
          <CardContainer title="Captured Face Preview" icon={FileImage} className="h-full">
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl bg-surface/30 overflow-hidden relative group">
              
              {imageSrc ? (
                <img 
                  src={imageSrc} 
                  alt="Captured" 
                  className="absolute inset-0 w-full h-full object-cover rounded-xl"
                />
              ) : (
                <div className="text-center p-6">
                  <div className="bg-surface-hover w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <FileImage className="w-8 h-8" />
                  </div>
                  <p className="text-slate-300 font-medium mb-1">No image captured</p>
                  <p className="text-slate-500 text-sm">Use the camera to capture a profile photo</p>
                </div>
              )}
            </div>
          </CardContainer>
        </div>

      </div>
      
      {/* Hidden Canvas for Processing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
