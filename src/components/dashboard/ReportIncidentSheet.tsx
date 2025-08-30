"use client";

import { useEffect, useState, useTransition } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ChevronsUpDown, Loader2, UploadCloud, MapPin, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitReport } from '@/app/actions';
import type { IncidentCategory, IncidentStatus } from '@/types';
import type { ValidateMangrovePhotoOutput } from '@/ai/flows/validate-mangrove-photo';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '../ui/card';

const formSchema = z.object({
  description: z.string().min(10, 'Please provide a detailed description.'),
  category: z.string().nonempty('Please select a category.'),
  photo: z
    .custom<FileList>()
    .refine(files => files?.length === 1, 'Photo is required.')
    .refine(files => files?.[0]?.type.startsWith('image/'), 'Please upload an image file.'),
});

type FormValues = z.infer<typeof formSchema>;

interface ReportIncidentSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportIncidentSheet({ open, onOpenChange }: ReportIncidentSheetProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{ validation?: ValidateMangrovePhotoOutput, error?: string } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      category: '',
      photo: undefined,
    },
  });

  const photoRef = form.register('photo');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const onSubmit = (values: FormValues) => {
    const formData = new FormData();
    formData.append('description', values.description);
    formData.append('category', values.category);
    formData.append('photo', values.photo[0]);
    
    setSubmissionResult(null);

    startTransition(async () => {
      const result = await submitReport(formData);
      setSubmissionResult(result);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: result.error,
        });
      }
    });
  };
  
  useEffect(() => {
    if (submissionResult && !submissionResult.error && submissionResult.validation) {
      const { mangrovePresenceConfidence, pollutionDetectedConfidence, isSuspicious } = submissionResult.validation;
      if (!isSuspicious) {
        toast({
          title: 'Report Submitted!',
          description: 'Thank you for your contribution.',
        });
        setTimeout(() => {
          onOpenChange(false);
          resetForm();
        }, 1000);
      }
    }
  }, [submissionResult, onOpenChange, toast]);

  const resetForm = () => {
    form.reset();
    setImagePreview(null);
    setSubmissionResult(null);
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      resetForm();
    }
    onOpenChange(isOpen);
  }

  const categories: IncidentCategory[] = ['Illegal Cutting', 'Pollution/Dumping', 'Land Reclamation', 'Other'];

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent className="sm:max-w-lg w-full flex flex-col">
        <SheetHeader>
          <SheetTitle>Report a New Incident</SheetTitle>
          <SheetDescription>
            Help protect our mangroves. Fill out the form below to report an incident.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-4 pl-1 -ml-1 space-y-6 py-4">
              <FormField
                control={form.control}
                name="photo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Incident Photo</FormLabel>
                    <FormControl>
                      <div className="relative flex justify-center items-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                        <Input
                          type="file"
                          className="absolute w-full h-full opacity-0 cursor-pointer"
                          accept="image/*"
                          {...photoRef}
                          onChange={handlePhotoChange}
                          disabled={isPending}
                        />
                        {imagePreview ? (
                          <>
                            <Image src={imagePreview} alt="Preview" fill className="object-cover rounded-lg" />
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute top-2 right-2 z-10 h-6 w-6"
                              onClick={() => {
                                form.setValue('photo', new DataTransfer().files);
                                setImagePreview(null);
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </>
                        ) : (
                          <div className="text-center text-muted-foreground">
                            <UploadCloud className="mx-auto h-12 w-12" />
                            <p className="mt-2 text-sm">Click or drag to upload</p>
                            <p className="text-xs">PNG, JPG, GIF up to 10MB</p>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select incident category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe what you saw in as much detail as possible."
                        className="resize-none"
                        rows={5}
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormItem>
                <FormLabel>Location (auto-captured)</FormLabel>
                <div className="flex items-center gap-2 p-2 rounded-md border bg-muted">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">12.9716° N, 77.5946° E</span>
                </div>
              </FormItem>

              {submissionResult && (
                <Card className={cn(submissionResult.error || submissionResult.validation?.isSuspicious ? 'bg-destructive/10 border-destructive' : 'bg-green-500/10 border-green-500')}>
                  <CardContent className="p-4 space-y-2">
                     <h4 className="font-semibold">{submissionResult.error ? "Error" : "AI Validation Result"}</h4>
                    {submissionResult.error && <p className="text-sm text-destructive-foreground">{submissionResult.error}</p>}
                    {submissionResult.validation && (
                      <div className="text-sm space-y-1">
                        <p>Mangrove Presence: <span className="font-medium">{Math.round(submissionResult.validation.mangrovePresenceConfidence * 100)}%</span></p>
                        <p>Pollution Detected: <span className="font-medium">{Math.round(submissionResult.validation.pollutionDetectedConfidence * 100)}%</span></p>
                        {submissionResult.validation.isSuspicious && <p className="font-bold text-destructive">This report is flagged as suspicious. Please review and resubmit.</p>}
                        {!submissionResult.validation.isSuspicious && !submissionResult.error && <p className="font-bold text-primary">Report looks good! Submitting...</p>}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

            </div>
            <SheetFooter className="pt-4">
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? 'Analyzing & Submitting...' : 'Submit Report'}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
