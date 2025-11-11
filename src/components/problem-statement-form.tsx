"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { ProblemStatement, Teams, BusinessMetrics, UrgencyLevels } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";

const formSchema = z.object({
  title: z.string().min(1, {
    message: "Problem title is required.",
  }),
  description: z.string().min(1, {
    message: "Description is required.",
  }),
  sourceTeam: z.enum(Teams, { required_error: "Source team is required."}),
  affectedTeams: z.array(z.enum(Teams)).min(1, { message: "Select at least one affected team." }),
  businessMetrics: z.array(z.enum(BusinessMetrics)).min(1, { message: "Select at least one business metric." }),
  impactScore: z.number().min(1).max(10),
  urgency: z.enum(UrgencyLevels),
  discussionNotes: z.string().optional(),
  userName: z.string().min(1, { message: "Your name is required." }),
});

type ProblemStatementFormValues = z.infer<typeof formSchema>;

interface ProblemStatementFormProps {
  onAddProblem: (problem: Omit<ProblemStatement, 'id' | 'userId'>) => void;
  disabled?: boolean;
}

export function ProblemStatementForm({ onAddProblem, disabled }: ProblemStatementFormProps) {
  const form = useForm<ProblemStatementFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      sourceTeam: "Leadership",
      affectedTeams: [],
      businessMetrics: [],
      impactScore: 5,
      urgency: "Medium",
      discussionNotes: "",
      userName: "",
    },
  });

  function onSubmit(values: ProblemStatementFormValues) {
    onAddProblem(values);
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
            <fieldset disabled={disabled} className="space-y-6">
              <FormField
                control={form.control}
                name="userName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Problem Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Customer churn is high" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detailed Description</FormLabel>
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

              <FormField
                control={form.control}
                name="sourceTeam"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Source Team</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a team" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Teams.map(team => (
                          <SelectItem key={team} value={team}>{team}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="affectedTeams"
                render={() => (
                  <FormItem>
                    <FormLabel>Affected Teams</FormLabel>
                    <div className="grid grid-cols-2 gap-2">
                    {Teams.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name="affectedTeams"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                {item}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="businessMetrics"
                render={() => (
                  <FormItem>
                    <FormLabel>Business Metrics</FormLabel>
                    <div className="grid grid-cols-2 gap-2">
                    {BusinessMetrics.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name="businessMetrics"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                {item}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="impactScore"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Impact Score ({field.value})</FormLabel>
                      <FormControl>
                        <Slider
                          min={1}
                          max={10}
                          step={1}
                          defaultValue={[field.value]}
                          onValueChange={(value) => field.onChange(value[0])}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="urgency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Urgency</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select urgency level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {UrgencyLevels.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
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
              <Button type="submit" className="w-full" disabled={disabled}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Problem Statement
              </Button>
            </fieldset>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
