"use client";

import { useState } from "react";

import { AppHeader } from "@/components/app-header";
import { ProblemStatementForm } from "@/components/problem-statement-form";
import { ProblemStatementMatrix } from "@/components/problem-statement-matrix";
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
    statement: "Recruitment process is too slow, taking over 60 days to fill a position.",
    impact: "high",
    targetArea: "Recruitment",
    sourceArea: "HR Policy",
    affectedAreas: "All departments",
    discussionNotes: "CEO mentioned this is a top priority for this quarter. Affects our ability to scale.",
    priorityScore: 9,
    rationale: "High impact on business growth and scalability. Affects all departments and is a stated CEO priority."
  },
  {
    id: '2',
    statement: "Field ops teams lack a real-time scheduling tool, leading to inefficient routing.",
    impact: "medium",
    targetArea: "Field Ops",
    sourceArea: "Technology Gap",
    affectedAreas: "Scheduling, Account Management",
    discussionNotes: "Scheduling team is currently using spreadsheets. Lots of manual work and errors.",
    priorityScore: 7,
    rationale: "Medium impact with a clear path to improvement through technology. Directly affects operational efficiency."
  },
  {
    id: '3',
    statement: "The monthly QC report is generated manually and is often late.",
    impact: "low",
    targetArea: "QC",
    sourceArea: "Reporting Process",
    affectedAreas: "Account Management",
    discussionNotes: "While annoying, it has not caused major client issues yet. Could be automated.",
    priorityScore: 4,
    rationale: "Low business impact, though it presents a clear opportunity for automation to improve efficiency. It's a localized problem within the QC team."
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
                        <li>Capture impact, target areas, and discussion notes for context.</li>
                        <li>The list of problems will appear in the matrix to the right.</li>
                        <li>Click <strong>Prioritize with AI</strong> to automatically get a priority score and rationale.</li>
                        <li>Use the prioritized list to focus your resources effectively.</li>
                    </ol>
                </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <ProblemStatementMatrix
              problems={problems}
              onPrioritize={handlePrioritize}
              onDeleteProblem={handleDeleteProblem}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
