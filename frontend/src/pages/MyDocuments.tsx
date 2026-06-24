import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import PageTransition from "@/components/PageTransition";
import { FileText, Plus, Search, Filter, MoreHorizontal, Clock, CheckCircle2, PenLine } from "lucide-react";

const documents = [
  { name: "Q4 Sales Report", status: "Generated", edited: "2 hours ago", type: "Report", user: "JD" },
  { name: "Freelance Contract - John", status: "Draft", edited: "5 hours ago", type: "Contract", user: "JD" },
  { name: "NDA - Acme Corp", status: "Generated", edited: "1 day ago", type: "Legal", user: "JD" },
  { name: "Marketing Proposal", status: "Draft", edited: "2 days ago", type: "Proposal", user: "JD" },
  { name: "Employee Handbook v2", status: "Generated", edited: "3 days ago", type: "HR", user: "JD" },
  { name: "Invoice #1042", status: "Generated", edited: "4 days ago", type: "Finance", user: "JD" },
  { name: "Product Roadmap 2024", status: "Draft", edited: "5 days ago", type: "Strategy", user: "JD" },
  { name: "Partnership Agreement", status: "Generated", edited: "1 week ago", type: "Legal", user: "JD" },
];

const statusIcon = (status: string) =>
  status === "Generated" ? (
    <CheckCircle2 className="w-4 h-4 text-success" strokeWidth={1.5} />
  ) : (
    <PenLine className="w-4 h-4 text-warning" strokeWidth={1.5} />
  );

const MyDocuments = () => (
  <div className="flex min-h-screen bg-background">
    <DashboardSidebar />
    <div className="flex-1 ml-60 flex flex-col">
      <DashboardHeader />
      <PageTransition>
        <main className="flex-1 px-8 py-8 max-w-5xl mx-auto w-full space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">My Documents</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage and organize all your generated documents</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-primary-foreground bg-primary hover:opacity-90 transition-opacity shadow-soft">
              <Plus className="w-4 h-4" strokeWidth={1.5} />
              New Document
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search documents..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">
              <Filter className="w-4 h-4" strokeWidth={1.5} />
              Filter
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-2xl p-5 hover:shadow-card transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-muted transition-all">
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  </button>
                </div>
                <h3 className="text-sm font-medium text-foreground mb-1 truncate">{doc.name}</h3>
                <span className="inline-block text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-md mb-3">{doc.type}</span>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    {statusIcon(doc.status)}
                    <span>{doc.status}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" strokeWidth={1.5} />
                    <span>{doc.edited}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </PageTransition>
    </div>
  </div>
);

export default MyDocuments;
