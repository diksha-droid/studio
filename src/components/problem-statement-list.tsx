
"use client";

import * as React from "react";
import { BrainCircuit, Loader2, Trash2, FileDown, MoreVertical } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { PrioritizedProblemStatement } from "@/lib/types";
import { TeamIcons, UrgencyIcons } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "./ui/separator";

interface ProblemStatementListProps {
  problems: PrioritizedProblemStatement[];
  onPrioritize: () => Promise<void>;
  onDeleteProblem: (id: string) => void;
  onExport: () => void;
  isLoading: boolean;
}

export function ProblemStatementList({
  problems,
  onPrioritize,
  onDeleteProblem,
  onExport,
  isLoading,
}: ProblemStatementListProps) {
  
  const sortedProblems = React.useMemo(() => {
    return [...problems].sort((a, b) => {
      const aScore = a.priorityScore ?? -1;
      const bScore = b.priorityScore ?? -1;
      return bScore - aScore;
    });
  }, [problems]);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Problem Statements</CardTitle>
                <CardDescription>
                A prioritized list of identified problems.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                 <Button onClick={onPrioritize} disabled={isLoading || problems.length === 0} size="sm">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <BrainCircuit className="mr-2 h-4 w-4" />
                    )}
                    Prioritize with AI
                </Button>
                <Button onClick={onExport} disabled={problems.length === 0} size="sm" variant="outline">
                    <FileDown className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedProblems.length > 0 ? (
            sortedProblems.map((problem) => (
              <Card key={problem.id} className="overflow-hidden">
                <CardHeader className="p-4 bg-muted/50">
                   <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                             {problem.priorityScore !== undefined ? (
                                <div 
                                    className="flex items-center justify-center h-10 w-10 rounded-full font-bold bg-primary text-primary-foreground text-lg"
                                >
                                    {problem.priorityScore}
                                </div>
                            ) : (
                                <div 
                                    className="flex items-center justify-center h-10 w-10 rounded-full font-bold bg-secondary text-secondary-foreground"
                                >
                                    -
                                </div>
                            )}
                            <div>
                                <CardTitle className="text-lg">{problem.title}</CardTitle>
                                {problem.rationale && <CardDescription className="text-xs max-w-prose mt-1">{problem.rationale}</CardDescription>}
                            </div>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => onDeleteProblem(problem.id)} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4"/>
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                   </div>
                </CardHeader>
                <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Details</h4>
                        <p className="text-foreground">{problem.description}</p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Source Team</h4>
                        <div className="flex items-center gap-2">
                            {React.createElement(TeamIcons[problem.sourceTeam], { className: "h-4 w-4" })}
                            <span>{problem.sourceTeam}</span>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Affected Teams</h4>
                        <div className="flex flex-wrap gap-2">
                            {problem.affectedTeams.map(team => (
                                <Badge key={team} variant="secondary" className="flex items-center gap-1.5">
                                    {React.createElement(TeamIcons[team], { className: "h-3 w-3" })}
                                    {team}
                                </Badge>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Business Metrics</h4>
                         <div className="flex flex-wrap gap-1">
                          {problem.businessMetrics.map(metric => <Badge key={metric} variant="outline">{metric}</Badge>)}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Impact</h4>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-base">{problem.impactScore}</span>
                            <span className="text-muted-foreground">/ 10</span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Urgency</h4>
                        <div className="flex items-center gap-2">
                            {React.createElement(UrgencyIcons[problem.urgency], { className: "h-4 w-4" })}
                            <span className="capitalize">{problem.urgency}</span>
                        </div>
                    </div>
                </CardContent>
                {problem.discussionNotes && (
                    <CardFooter className="p-4 border-t">
                        <details className="w-full">
                            <summary className="cursor-pointer text-xs font-medium text-muted-foreground">Discussion Notes</summary>
                            <p className="text-sm text-foreground mt-2 whitespace-pre-wrap">{problem.discussionNotes}</p>
                        </details>
                    </CardFooter>
                )}
              </Card>
            ))
          ) : (
            <div className="py-24 text-center text-muted-foreground">
                <p>No problems added yet.</p>
                <p className="text-xs">Use the form on the left to add your first problem statement.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
