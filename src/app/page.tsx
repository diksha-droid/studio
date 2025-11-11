"use client";

import { useEffect, useMemo } from "react";
import { collection, doc } from 'firebase/firestore';

import { AppHeader } from "@/components/app-header";
import { ProblemStatementForm } from "@/components/problem-statement-form";
import { ProblemStatementList } from "@/components/problem-statement-list";
import { ProblemStatement } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { useAuth, useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";


export default function Home() {
  const { toast } = useToast();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  useEffect(() => {
    if (!user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const problemStatementsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'problemStatements');
  }, [firestore]);

  const { data: problems, isLoading: areProblemsLoading } = useCollection<ProblemStatement>(problemStatementsRef);

  const handleAddProblem = (newProblem: Omit<ProblemStatement, 'id' | 'userId'>) => {
    if (!problemStatementsRef || !user) return;
    const problemWithId: Omit<ProblemStatement, 'id'> = {
      ...newProblem,
      userId: user.uid,
    };
    addDocumentNonBlocking(problemStatementsRef, problemWithId);
    toast({
      title: "Success",
      description: "Problem statement added.",
    });
  };

  const handleDeleteProblem = (id: string) => {
    if (!problemStatementsRef) return;
    deleteDocumentNonBlocking(doc(problemStatementsRef, id));
    toast({
      title: "Success",
      description: "Problem statement removed.",
    });
  }

  const handleExport = () => {
    if (!problems) return;

    const headers = [
      "ID", "User Name", "Title", "Description", "Source Team", "Affected Teams",
      "Business Metrics", "Impact Score", "Urgency", "Discussion Notes"
    ];

    const rows = problems.map(p => [
      p.id,
      `"${p.userName.replace(/"/g, '""')}"`,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.description.replace(/"/g, '""')}"`,
      p.sourceTeam,
      `"${p.affectedTeams.join(", ")}"`,
      `"${p.businessMetrics.join(", ")}"`,
      p.impactScore,
      p.urgency,
      `"${(p.discussionNotes || '').replace(/"/g, '""')}"`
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
            <ProblemStatementForm onAddProblem={handleAddProblem} disabled={!user} />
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
                        <li>Capture all the details about the problem to give the context.</li>
                        <li>The list of problems will appear in the list to the right, sorted by impact.</li>
                        <li>Export your prioritized list to CSV for sharing.</li>
                    </ol>
                </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <ProblemStatementList
              problems={problems || []}
              onDeleteProblem={handleDeleteProblem}
              onExport={handleExport}
              isLoading={areProblemsLoading || isUserLoading}
              currentUser={user}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
