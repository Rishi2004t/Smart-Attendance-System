import { useEffect, useState } from "react";
import { Play, Square, Video, ListChecks, CheckCircle2, AlertCircle } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import CardContainer from "../components/ui/CardContainer";
import Button from "../components/ui/Button";
import CameraView from "../components/CameraView";
import AttendanceTable from "../components/AttendanceTable";
import { getAttendance } from "../services/api";

export default function AttendancePage() {
  const [scanning, setScanning]   = useState(false);
  const [detected, setDetected]   = useState([]);
  const [records, setRecords]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [toast, setToast]         = useState(null);

  const fetchRecords = async (isInitial = false) => {
    try {
      if (isInitial) setLoading(true);
      const result = await getAttendance();
      setRecords(result.data);
      
      // Automatically update the "Detected This Session" view with recent logs
      if (result.data && result.data.length > 0) {
        // Take the last 5 entries and reverse them so the newest is on top
        const recent = result.data.slice(-5).reverse().map(r => ({
          id: r.student_id,
          name: r.name,
          time: r.time
        }));
        setDetected(recent);
      }
      
      setError(null);
    } catch (err) {
      console.error("Fetch attendance error:", err);
      setError("Failed to load attendance records");
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchRecords(true);

    // Auto-refresh interval (every 3 seconds)
    // This allows detections from the background Python script to show up automatically.
    const interval = setInterval(() => {
      fetchRecords();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  async function toggleScanning() {
    if (scanning) {
      setScanning(false);
      return;
    }

    setScanning(true);
    showToast("Live Capture Mode active. Check the log below for results.");
    
    // Stop scanning UI after 60 seconds
    setTimeout(() => {
      setScanning(false);
    }, 60000);
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <div className="space-y-6 pb-20">
      <PageHeader 
        title="Live Attendance Capture" 
        description="Position the camera to scan faces and automatically mark attendance."
        action={
          <Button 
            variant={scanning ? "danger" : "primary"}
            icon={scanning ? Square : Play}
            onClick={toggleScanning}
          >
            {scanning ? "Stop Capture" : "Start Capture"}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 transform-gpu">
        
        {/* Left Column: Camera */}
        <div className="lg:col-span-2 space-y-6">
          <CardContainer title="Camera Feed" icon={Video}>
             <CameraView isActive={scanning} />
          </CardContainer>

          <CardContainer title="Full Attendance Log" icon={ListChecks}>
             {error ? (
               <div className="p-8 text-center text-red-400 bg-red-500/10 rounded-xl border border-red-500/20 flex flex-col items-center gap-2">
                 <AlertCircle className="w-8 h-8" />
                 <p>{error}</p>
                 <Button variant="outline" size="sm" onClick={() => fetchRecords(true)}>Retry</Button>
               </div>
             ) : (
               <AttendanceTable records={records} isLoading={loading} />
             )}
          </CardContainer>
        </div>

        {/* Right Column: Detected Stream */}
        <div className="lg:col-span-1">
          <CardContainer title="Detected This Session" icon={CheckCircle2} className="h-[auto] max-h-[800px]">
            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {detected.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <div className="bg-surface-hover w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Scan className="w-6 h-6" />
                  </div>
                  <p>Awaiting detections...</p>
                </div>
              ) : (
                detected.map((s, idx) => (
                  <div 
                    key={`${s.id}-${idx}`} 
                    className="flex justify-between items-center p-3 rounded-xl bg-surface-hover border border-border animate-[fadeSlide_0.3s_ease-out]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-200">{s.name}</p>
                        <p className="text-xs text-slate-400 font-mono">{s.id}</p>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 bg-surface px-2 py-1 rounded-md">
                      {s.time}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContainer>
        </div>

      </div>

      {/* Floating Toast Notification */}
      <div className={`fixed bottom-6 right-6 transition-all duration-300 transform ${toast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'} z-50`}>
        <div className="bg-emerald-500 text-white px-5 py-3 rounded-xl shadow-[0_10px_40px_rgba(16,185,129,0.3)] font-medium flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          {toast}
        </div>
      </div>
    </div>
  );
}

// Quick helper icon for the empty state
function Scan(props) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>
    </svg>
  );
}
