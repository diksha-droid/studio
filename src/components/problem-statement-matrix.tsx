"use client";

import * as React from "react";
import { ArrowUpDown, BrainCircuit, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PrioritizedProblemStatement } from "@/lib/types";
import { TeamIcons, UrgencyIcons } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

interface ProblemStatementMatrixProps {
  problems: PrioritizedProblemStatement[];
  onPrioritize: () => Promise<void>;
  onDeleteProblem: (id: string) => void;
  isLoading: boolean;
}

type SortKey = keyof PrioritizedProblemStatement | null;
type SortDirection = "asc" | "desc";

export function ProblemStatementMatrix({
  problems,
  onPrioritize,
  onDeleteProblem,
  isLoading,
}: ProblemStatementMatrixProps) {
  const [sortKey, setSortKey] = React.useState<SortKey>("priorityScore");
  const [sortDirection, setSortDirection] = React.useState<SortDirection>("desc");

  const sortedProblems = React.useMemo(() => {
    if (!sortKey) return problems;

    return [...problems].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue === undefined && bValue === undefined) return 0;
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;
      
      if (aValue < bValue) {
        return sortDirection === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortDirection === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [problems, sortKey, sortDirection]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const SortableHeader = ({ tkey, label, className }: { tkey: SortKey, label: string, className?: string }) => (
    <Button variant="ghost" onClick={() => handleSort(tkey)} className={className}>
      {label}
      {sortKey === tkey && <ArrowUpDown className="ml-2 h-4 w-4" />}
    </Button>
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Problem Statements Matrix</CardTitle>
                <CardDescription>
                A prioritized list of identified problems.
                </CardDescription>
            </div>
            <Button onClick={onPrioritize} disabled={isLoading || problems.length === 0} size="sm">
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <BrainCircuit className="mr-2 h-4 w-4" />
                )}
                Prioritize with AI
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px] p-2"><SortableHeader tkey="priorityScore" label="Priority" className="-ml-4" /></TableHead>
                <TableHead><SortableHeader tkey="title" label="Problem" className="-ml-4"/></TableHead>
                <TableHead><SortableHeader tkey="impactScore" label="Impact" className="-ml-4"/></TableHead>
                <TableHead><SortableHeader tkey="urgency" label="Urgency" className="-ml-4"/></TableHead>
                <TableHead>Source</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedProblems.length > 0 ? (
                sortedProblems.map((problem) => (
                  <TableRow key={problem.id}>
                    <TableCell>
                      {problem.priorityScore !== undefined ? (
                         <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex justify-center">
                                    <div 
                                        className="flex items-center justify-center h-8 w-8 rounded-full font-bold bg-primary/20 text-primary-dark"
                                    >
                                        {problem.priorityScore}
                                    </div>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="max-w-xs">{problem.rationale || "No rationale provided."}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                      ) : <div className="text-center text-muted-foreground">-</div>}
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span>{problem.title}</span>
                        <span className="text-xs text-muted-foreground max-w-xs truncate">{problem.description}</span>
                        <div className="flex gap-1 mt-1 flex-wrap">
                          {problem.businessMetrics.map(metric => <Badge key={metric} variant="secondary">{metric}</Badge>)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <span className="font-bold">{problem.impactScore}</span>
                            <span className="text-muted-foreground">/ 10</span>
                        </div>
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            {React.createElement(UrgencyIcons[problem.urgency], { className: "h-4 w-4" })}
                            <span className="capitalize">{problem.urgency}</span>
                        </div>
                    </TableCell>
                    <TableCell>
                         <div className="flex items-center gap-2">
                            {React.createElement(TeamIcons[problem.sourceTeam], { className: "h-4 w-4 text-muted-foreground" })}
                            <span>{problem.sourceTeam}</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => onDeleteProblem(problem.id)}>
                            <Trash2 className="h-4 w-4 text-destructive/70 hover:text-destructive" />
                            <span className="sr-only">Delete</span>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center"
                  >
                    No problems added yet. Add one to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
