"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProblemStatement, TargetAreas } from "@/lib/types";

const formSchema = z.object({
  statement: z.string().min(10, {
    message: "Problem statement must be at least 10 characters.",
  }),
  impact: z.enum(["low", "medium", "high"]),
  targetArea: z.enum(TargetAreas),
  sourceArea: z.string().min(2, {
    message: "Source area must be at least 2 characters.",
  }),
  affectedAreas: z.string().min(2, {
    message: "Affected areas must be at least 2 characters.",
  }),
  discussionNotes: z.string().optional(),
});

type ProblemStatementFormValues = z.infer<typeof formSchema>;

interface ProblemStatementFormProps {
  onAddProblem: (problem: Omit<ProblemStatement, 'id'>) => void;
}

export function ProblemStatementForm({ onAddProblem }: ProblemStatementFormProps) {
  const form = useForm<ProblemStatementFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      statement: "",
      impact: "medium",
      targetArea: "Technology",
      sourceArea: "",
      affectedAreas: "",
      discussionNotes: "",
    },
  });

  function onSubmit(values: ProblemStatementFormValues) {
    onAddProblem(values as Omit<ProblemStatement, 'id'>);
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a New Problem</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="statement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Problem Statement</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the problem in detail..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="impact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Impact</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select impact level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetArea"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Area</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select target area" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TargetAreas.map(area => (
                          <SelectItem key={area} value={area}>{area}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="sourceArea"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source Area</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Legacy software" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="affectedAreas"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Affected Areas</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Sales, Customer Support" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="discussionNotes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discussion Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Capture notes from the team discussion..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Problem Statement
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
