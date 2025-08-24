'use client';

import { useState, useMemo, useEffect } from 'react';
import { resources } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const ITEMS_PER_PAGE = 6;

export default function ResourceLibrary() {
  const [filters, setFilters] = useState({
    board: 'all',
    subject: 'all',
    grade: 'all',
  });
  const [itemsLoaded, setItemsLoaded] = useState(ITEMS_PER_PAGE);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const boardMatch = filters.board === 'all' || resource.board === filters.board;
      const subjectMatch = filters.subject === 'all' || resource.subject === filters.subject;
      const gradeMatch = filters.grade === 'all' || resource.grade === filters.grade;
      return boardMatch && subjectMatch && gradeMatch;
    });
  }, [filters]);
  
  const handleFilterChange = (filterName: keyof typeof filters) => (value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    setItemsLoaded(ITEMS_PER_PAGE); // Reset loaded items on filter change
  };

  const subjectOptions = useMemo(() => ['all', ...Array.from(new Set(resources.map(r => r.subject)))], []);
  const gradeOptions = useMemo(() => ['all', ...Array.from(new Set(resources.map(r => r.grade))).sort((a,b) => parseInt(a) - parseInt(b))], []);

  const displayedResources = filteredResources.slice(0, itemsLoaded);

  const loadMore = () => {
    setItemsLoaded(prev => prev + ITEMS_PER_PAGE);
  };
  
  if (!isClient) return null;

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
        <Select value={filters.board} onValueChange={handleFilterChange('board')}>
          <SelectTrigger className="w-full md:w-auto">
            <SelectValue placeholder="Select Board" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Boards</SelectItem>
            <SelectItem value="cbse">CBSE</SelectItem>
            <SelectItem value="icse">ICSE</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.subject} onValueChange={handleFilterChange('subject')}>
          <SelectTrigger className="w-full md:w-auto">
            <SelectValue placeholder="Select Subject" />
          </SelectTrigger>
          <SelectContent>
            {subjectOptions.map(subject => (
              <SelectItem key={subject} value={subject} className="capitalize">{subject.replace('_', ' ')}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.grade} onValueChange={handleFilterChange('grade')}>
          <SelectTrigger className="w-full md:w-auto">
            <SelectValue placeholder="Select Grade" />
          </SelectTrigger>
          <SelectContent>
            {gradeOptions.map(grade => (
              <SelectItem key={grade} value={grade}>{grade === 'all' ? 'All Grades' : `Grade ${grade}`}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {displayedResources.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedResources.map((resource, index) => (
              <Card key={index} className="overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full capitalize bg-accent text-accent-foreground`}>
                      {resource.subject.replace('_', ' ')}
                    </span>
                    <div className="text-right">
                      <span className="text-xs font-medium text-muted-foreground block">Grade {resource.grade}</span>
                      <span className="text-xs font-medium text-muted-foreground uppercase">{resource.board}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-4 h-14">{resource.title}</h3>
                  <Button asChild variant="link" className="p-0">
                    <Link href={resource.link}>
                      View Resource <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {itemsLoaded < filteredResources.length && (
            <div className="text-center mt-12">
              <Button onClick={loadMore} size="lg" className="rounded-full">
                Show More
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-muted-foreground py-10">
          <h3 className="text-xl font-semibold">No resources found</h3>
          <p>Please try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
