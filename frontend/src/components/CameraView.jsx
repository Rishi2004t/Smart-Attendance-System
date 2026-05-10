import { useRef, useEffect } from "react";
import { Camera, Radio } from "lucide-react";

export default function CameraView({ isActive = false, className = "", videoRef }) {
  const localVideoRef = useRef(null);

  useEffect(() => {
    let stream = null;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: "user", width: 1280, height: 720 } 
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        if (videoRef) {
          videoRef.current = localVideoRef.current;
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    }

    function stopCamera() {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = null;
      }
    }

    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isActive, videoRef]);

  return (
    <div
      className={`relative w-full aspect-video rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-500 overflow-hidden bg-surface-hover ${
        isActive 
          ? "border-cyan-500 shadow-[0_0_30px_rgba(34,211,238,0.15)]" 
          : "border-dashed border-border"
      } ${className}`}
    >
      {/* Video Element */}
      <video
        ref={localVideoRef}
        autoPlay
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Live Badge */}
      {isActive && (
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500/20 text-red-400 px-3 py-1.5 rounded-full text-xs font-bold tracking-wider animate-pulse border border-red-500/30 z-20">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          LIVE
        </div>
      )}

      {/* Target reticle overlay when active */}
      {isActive && (
        <div className="absolute inset-x-12 inset-y-12 border-2 border-cyan-500/30 rounded-3xl pointer-events-none z-10">
          {/* Corner brackets */}
          <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-cyan-400 rounded-tl-xl" />
          <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-cyan-400 rounded-tr-xl" />
          <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-cyan-400 rounded-bl-xl" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-cyan-400 rounded-tr-xl" />
        </div>
      )}

      {/* Placeholder / Center Icon when inactive */}
      {!isActive && (
        <div className="text-center z-10 relative">
          <div className="text-slate-500 mb-2">
            <Camera className="w-12 h-12 mx-auto opacity-50" />
          </div>
          <p className="font-semibold text-slate-300">Camera Offline</p>
          <p className="text-sm text-slate-500 mt-1">Press Start to begin capture</p>
        </div>
      )}

      {/* Scanning laser animation */}
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 animate-[scan_2s_ease-in-out_infinite] z-20" />
      )}
    </div>
  );
}
