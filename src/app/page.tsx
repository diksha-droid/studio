"use client";

import { useState } from "react";

import { AppHeader } from "@/components/app-header";
import { ProblemStatementForm } from "@/components/problem-statement-form";
import { ProblemStatementList } from "@/components/problem-statement-list";
import { PrioritizedProblemStatement, ProblemStatement } from "@/lib/types";
import { getPrioritizedStatements } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const initialProblems: PrioritizedProblemStatement[] = [
  {
    id: '1',
    title: "Recruitment process is too slow",
    description: "Takes over 60 days to fill a position, which affects our ability to scale.",
    sourceTeam: "Recruitment",
    affectedTeams: ["Recruitment", "Field Ops", "Account Management"],
    businessMetrics: ["Reduce time", "Improve productivity"],
    impactScore: 8,
    urgency: "High",
    discussionNotes: "CEO mentioned this is a top priority for this quarter.",
    priorityScore: 9,
    rationale: "High urgency and high impact on business growth. Affects multiple departments and is a stated CEO priority."
  },
  {
    id: '2',
    title: "Lack of real-time scheduling tool for field ops",
    description: "Field ops teams lack a real-time scheduling tool, leading to inefficient routing and manual work.",
    sourceTeam: "Field Ops",
    affectedTeams: ["Field Ops", "Scheduling"],
    businessMetrics: ["Reduce cost", "Improve productivity"],
    impactScore: 6,
    urgency: "Medium",
    discussionNotes: "Scheduling team is currently using spreadsheets. Lots of manual work and errors.",
    priorityScore: 7,
    rationale: "Medium urgency with a clear path to improvement through technology. Directly affects operational efficiency."
  },
  {
    id: '3',
    title: "Monthly QC report is generated manually",
    description: "The monthly QC report is generated manually and is often late, though it has not caused major client issues yet.",
    sourceTeam: "QC",
    affectedTeams: ["QC", "Account Management"],
    businessMetrics: ["Improve quality", "Reduce time"],
    impactScore: 3,
    urgency: "Low",
    discussionNotes: "Could be automated, but not critical right now.",
    priorityScore: 4,
    rationale: "Low urgency and impact, though it presents a clear opportunity for automation to improve efficiency."
  }
];

export default function Home() {
  const [problems, setProblems] = useState<PrioritizedProblemStatement[]>(initialProblems);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAddProblem = (newProblem: Omit<ProblemStatement, 'id'>) => {
    const problemWithId: PrioritizedProblemStatement = {
      ...newProblem,
      id: crypto.randomUUID(),
    };
    setProblems((prev) => [problemWithId, ...prev]);
    toast({
      title: "Success",
      description: "Problem statement added.",
    });
  };

  const handleDeleteProblem = (id: string) => {
    setProblems((prev) => prev.filter((p) => p.id !== id));
    toast({
      title: "Success",
      description: "Problem statement removed.",
    });
  }

  const handlePrioritize = async () => {
    setIsLoading(true);
    try {
      const prioritized = await getPrioritizedStatements(problems);
      setProblems(prioritized);
      toast({
        title: "AI Prioritization Complete",
        description: "Priority scores and rationales have been updated.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "Could not get AI prioritization. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    const headers = [
      "ID", "Title", "Description", "Source Team", "Affected Teams",
      "Business Metrics", "Impact Score", "Urgency", "Discussion Notes",
      "Priority Score", "Rationale"
    ];

    const rows = problems.map(p => [
      p.id,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.description.replace(/"/g, '""')}"`,
      p.sourceTeam,
      `"${p.affectedTeams.join(", ")}"`,
      `"${p.businessMetrics.join(", ")}"`,
      p.impactScore,
      p.urgency,
      `"${(p.discussionNotes || '').replace(/"/g, '""')}"`,
      p.priorityScore || "",
      `"${(p.rationale || '').replace(/"/g, '""')}"`
    ].join(","));

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "problem-statements.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

     toast({
      title: "Export Successful",
      description: "The problem statements have been exported to CSV.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 space-y-8">
            <ProblemStatementForm onAddProblem={handleAddProblem} />
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Lightbulb className="w-8 h-8 text-accent"/>
                    <div>
                        <CardTitle>How it Works</CardTitle>
                        <CardDescription>A simple guide to prioritizing</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Use the form to add problem statements discussed with your team.</li>
                        <li>Capture all the details about the problem to give the AI context.</li>
                        <li>The list of problems will appear in the list to the right.</li>
                        <li>Click <strong>Prioritize with AI</strong> to automatically get a priority score and rationale.</li>
                        <li>Export your prioritized list to CSV for sharing.</li>
                    </ol>
                </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <ProblemStatementList
              problems={problems}
              onPrioritize={handlePrioritize}
              onDeleteProblem={handleDeleteProblem}
              onExport={handleExport}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
