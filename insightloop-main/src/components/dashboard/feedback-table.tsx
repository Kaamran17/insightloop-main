
"use client";

import { useState, useMemo, useTransition } from 'react';
import type { Feedback } from '@/hooks/use-feedback';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { formatDistanceToNow } from 'date-fns';
import { Star, Trash2, Download, Filter, Loader2, MoreVertical } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { deleteFeedback } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export function FeedbackTable({ initialFeedbacks }: { initialFeedbacks: Feedback[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number[]>([]);
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const filteredFeedbacks = useMemo(() => {
    return initialFeedbacks.filter(f => {
      const searchMatch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.message.toLowerCase().includes(searchTerm.toLowerCase());
      const ratingMatch = ratingFilter.length === 0 || ratingFilter.includes(f.starRating);
      return searchMatch && ratingMatch;
    });
  }, [initialFeedbacks, searchTerm, ratingFilter]);

  const toggleRatingFilter = (rating: number) => {
    setRatingFilter(prev =>
      prev.includes(rating) ? prev.filter(r => r !== rating) : [...prev, rating]
    );
  };

  const handleAllRatingsFilter = () => {
    if (ratingFilter.length > 0) {
      setRatingFilter([]);
    }
  };
  
  const handleDelete = (id: string) => {
    startTransition(async () => {
      const result = await deleteFeedback(id);
      if (result.success) {
        toast({ title: "Success", description: result.message });
      } else {
        toast({ variant: "destructive", title: "Error", description: result.message });
      }
    });
  };

  const exportData = (format: 'csv' | 'json') => {
    let dataStr: string;
    let fileName: string;

    if (format === 'json') {
      dataStr = JSON.stringify(filteredFeedbacks, null, 2);
      fileName = 'feedback.json';
    } else {
      const headers = 'id,name,email,message,starRating,recommendationScore,createdAt\n';
      const rows = filteredFeedbacks.map(f =>
        `"${f.id}","${f.name}","${f.email}","${f.message.replace(/"/g, '""')}","${f.starRating}","${f.recommendationScore}","${f.createdAt.toDate().toISOString()}"`
      ).join('\n');
      dataStr = headers + rows;
      fileName = 'feedback.csv';
    }

    const blob = new Blob([dataStr], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle>Feedback Entries</CardTitle>
        <CardDescription>Browse and manage all submitted feedback.</CardDescription>
        <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <Input
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="max-w-sm rounded-lg"
          />
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-lg gap-1">
                  <Filter className="h-3.5 w-3.5" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by Rating</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={ratingFilter.length === 0}
                  onCheckedChange={handleAllRatingsFilter}
                >
                  All Ratings
                </DropdownMenuCheckboxItem>
                {[1, 2, 3, 4, 5].map(rating => (
                  <DropdownMenuCheckboxItem
                    key={rating}
                    checked={ratingFilter.includes(rating)}
                    onCheckedChange={() => toggleRatingFilter(rating)}
                  >
                    {rating} Star{rating > 1 ? 's' : ''}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-lg gap-1">
                  <Download className="h-3.5 w-3.5" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Export as</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Button variant="ghost" className="w-full justify-start" onClick={() => exportData('csv')}>CSV</Button>
                <Button variant="ghost" className="w-full justify-start" onClick={() => exportData('json')}>JSON</Button>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">User</TableHead>
                <TableHead>Feedback</TableHead>
                <TableHead className="text-center">Rating</TableHead>
                <TableHead className="text-center">Recommend</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFeedbacks.length > 0 ? (
                filteredFeedbacks.map(f => (
                  <TableRow key={f.id}>
                    <TableCell>
                      <div className="font-medium">{f.name}</div>
                      <div className="text-sm text-muted-foreground">{f.email}</div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{f.message}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center">
                        {f.starRating} <Star className="ml-1 h-4 w-4 text-yellow-400 fill-yellow-400" />
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{f.recommendationScore}</TableCell>
                    <TableCell>{f.createdAt ? formatDistanceToNow(f.createdAt.toDate(), { addSuffix: true }) : 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <AlertDialog>
                          <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" disabled={isPending} className="rounded-lg">
                                 {isPending ? <Loader2 className="h-4 w-4 animate-spin"/> : <Trash2 className="h-4 w-4 text-destructive" />}
                              </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                              <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete the feedback.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(f.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                              </AlertDialogFooter>
                          </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No feedback found.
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
