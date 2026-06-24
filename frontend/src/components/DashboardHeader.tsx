import { Sparkles, Database, History, Settings } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import RecentDocuments from "./RecentDocuments";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

interface DashboardHeaderProps {
  onSessionSelect?: (sessionId: string) => void;
  onOpenSettings?: () => void;
}

const DashboardHeader = ({ onSessionSelect, onOpenSettings }: DashboardHeaderProps) => {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <>
      <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary">
            <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <span className="text-lg font-semibold text-foreground">AI Cofounder</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">


          <Sheet open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
            <SheetTrigger asChild>
              <button className="p-2.5 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors relative">
                <History className="w-[18px] h-[18px]" strokeWidth={1.5} />
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[450px] p-0 border-l border-border bg-card/95 backdrop-blur-2xl sm:rounded-l-[2rem] shadow-2xl overflow-y-auto">
              <SheetTitle className="sr-only">Recent Sessions</SheetTitle>
              <SheetDescription className="sr-only">View and resume your recent AI cofounder chat sessions.</SheetDescription>
              <div className="p-6 pb-0">
                <RecentDocuments onSessionSelect={(id) => {
                  setIsHistoryOpen(false);
                  onSessionSelect?.(id);
                }} />
              </div>
            </SheetContent>
          </Sheet>



          <ThemeToggle />
          <div className="pl-2 sm:pl-3 border-l border-border ml-1 sm:ml-2 flex items-center">
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      </header>
    </>
  );
};

export default DashboardHeader;
