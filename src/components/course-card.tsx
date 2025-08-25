import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  hint: string;
  category: string;
}

export function CourseCard({ title, description, image, hint, category }: CourseCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-card rounded-xl">
      <div className="relative">
        <Image
          src={image}
          width="600"
          height="400"
          alt={title}
          data-ai-hint={hint}
          className="object-cover w-full h-48"
        />
        <div className="absolute top-2 right-2 bg-primary/80 text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">{category}</div>
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm font-body">{description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-gray-50 dark:bg-card-foreground/5 p-4">
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold flex-grow">
          Enroll Free <ArrowRight className="ml-2 size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Listen to course description">
          <Volume2 className="h-5 w-5 text-muted-foreground" />
        </Button>
      </CardFooter>
    </Card>
  );
}
