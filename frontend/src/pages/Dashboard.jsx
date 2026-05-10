import { useState, useEffect } from "react";
import { Users, UserCheck, TrendingUp, CalendarDays } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import AttendanceTable from "../components/AttendanceTable";
import StatCard from "../components/ui/StatCard";
import PageHeader from "../components/ui/PageHeader";
import CardContainer from "../components/ui/CardContainer";
import { getStudents, getAttendance } from "../services/api";

const mockChartData = [
  { name: 'Mon', attendance: 85 },
  { name: 'Tue', attendance: 88 },
  { name: 'Wed', attendance: 92 },
  { name: 'Thu', attendance: 89 },
  { name: 'Fri', attendance: 95 },
];

export default function Dashboard() {
  const [stats, setStats]     = useState({ totalStudents: 0, totalPresent: 0, attendancePct: 0 });
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    async function fetchData(showLoading = true) {
      try {
        if (showLoading) setLoading(true);
        const [studentRes, attendanceRes] = await Promise.all([
          getStudents(), 
          getAttendance()
        ]);
        
        const totalStudents = studentRes.data.length;
        const totalPresent = attendanceRes.data.length; 
        const attendancePct = totalStudents > 0 
          ? Math.round((totalPresent / totalStudents) * 100) 
          : 0;

        setStats({
          totalStudents,
          totalPresent,
          attendancePct
        });
        
        setRecords(attendanceRes.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to fetch dashboard data");
      } finally {
        if (showLoading) setLoading(false);
      }
    }

    // Initial fetch
    fetchData(true);

    // Auto-refresh every 5 seconds (Requirement 6)
    const interval = setInterval(() => {
      fetchData(false); // Don't show full-page loading spinner on refresh
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard Overview" 
        description="Real-time analytics for today's attendance session."
      />

      {/* Stat cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Students" 
          value={loading ? "—" : stats.totalStudents} 
          icon={Users} 
          colorClass="text-indigo-400 bg-indigo-500/10"
        />
        <StatCard 
          title="Present Today" 
          value={loading ? "—" : stats.totalPresent} 
          icon={UserCheck} 
          colorClass="text-emerald-400 bg-emerald-500/10"
        />
        <StatCard 
          title="Attendance Rate" 
          value={loading ? "—" : `${stats.attendancePct}%`} 
          icon={TrendingUp} 
          colorClass="text-cyan-400 bg-cyan-500/10"
          trend={{ isPositive: true, value: 5.2 }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analytics Chart */}
        <div className="lg:col-span-2">
          <CardContainer title="Weekly Attendance Trends" icon={TrendingUp}>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Area type="monotone" dataKey="attendance" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#colorAttendance)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContainer>
        </div>

        {/* Mini Summary List (Right col) */}
        <div className="lg:col-span-1">
          <CardContainer title="Quick Stats" icon={Users}>
             <div className="space-y-4">
               <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400 font-medium">Daily Target (95%)</span>
                    <span className="text-slate-200">{stats.attendancePct}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-hover rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-1000" 
                      style={{ width: loading ? '0%' : `${stats.attendancePct}%` }}
                    />
                  </div>
               </div>
               
               <div className="pt-4 border-t border-border mt-4">
                  <div className="flex justify-between items-center bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                     <span className="text-emerald-400 font-semibold text-sm">Status</span>
                     <span className="text-emerald-400 text-xs tracking-wider uppercase font-bold px-2.5 py-1 bg-emerald-500/20 rounded-full">On Track</span>
                  </div>
               </div>
             </div>
          </CardContainer>
        </div>
      </div>

      {/* Attendance log */}
      <CardContainer title="Today's Attendance Log" icon={CalendarDays}>
        <AttendanceTable records={records} isLoading={loading} />
      </CardContainer>
    </div>
  );
}
