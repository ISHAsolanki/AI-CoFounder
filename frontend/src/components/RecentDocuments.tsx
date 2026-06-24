import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";

interface Session {
  id: string;
  name: string;
  status: string;
  date: string;
  borderColor: string;
  snippet?: string;
  text: string;
}



const BORDER_COLORS = [
  "hsl(262, 60%, 58%)",
  "hsl(200, 70%, 50%)",
  "hsl(150, 50%, 40%)",
  "hsl(330, 60%, 50%)",
];

interface RecentDocumentsProps {
  onSessionSelect?: (sessionId: string) => void;
}

const RecentDocuments = ({ onSessionSelect }: RecentDocumentsProps) => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { userId } = useAuth();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const guestId = localStorage.getItem('guest_id');
        if (!guestId && !userId) {
          setIsLoading(false);
          return;
        }

        const url = new URL('http://localhost:3000/api/sessions');
        if (userId) url.searchParams.append('userId', userId);
        if (guestId) url.searchParams.append('guestId', guestId);

        const res = await fetch(url.toString());
        const data = await res.json();
        
        if (Array.isArray(data)) {
          const mapped = data.map((s: any, i: number) => ({
            ...s,
            borderColor: BORDER_COLORS[i % BORDER_COLORS.length]
          }));
          setSessions(mapped);
        }
      } catch (error) {
        console.error("Failed to fetch sessions", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSessions();
  }, [userId]);

  return (
    <section>
      <div className="mb-6">
      <h2 className="section-title text-xl">Recent sessions</h2>
      <p className="section-subtitle text-xs mt-1">Track your latest activity and jump back in quickly.</p>
    </div>
        <div className="flex flex-col gap-2">
          {isLoading ? (
            <div className="p-4 text-center text-sm text-muted-foreground">Loading sessions...</div>
          ) : sessions.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground border border-dashed border-border rounded-xl">No recent sessions found</div>
          ) : (
            sessions.map((doc) => (
              <div
                key={doc.id}
                onClick={() => onSessionSelect?.(doc.id)}
                className="group flex flex-col p-4 rounded-xl transition-all hover:-translate-y-0.5 cursor-pointer bg-card border text-foreground shadow-soft hover:shadow-card"
                style={{ borderColor: doc.borderColor }}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-[14px] truncate pr-4 leading-tight">{doc.name}</span>
                </div>
                {doc.snippet && (
                  <div className="mb-2 flex-1 overflow-hidden">
                    <p className="text-[12px] text-muted-foreground truncate">{doc.snippet}</p>
                  </div>
                )}
                <div className="flex justify-end">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">{doc.date}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
  );
};

export default RecentDocuments;
