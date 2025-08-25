import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ImpactStoryProps {
  name: string;
  story: string;
  image: string;
  hint: string;
  type: 'Success Story' | 'Blog Post';
}

export function ImpactStory({ name, story, image, hint, type }: ImpactStoryProps) {
  const isBlogPost = type === 'Blog Post';

  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-card rounded-xl">
      {isBlogPost ? (
        <Image
          src={image}
          width="600"
          height="400"
          alt={name}
          data-ai-hint={hint}
          className="object-cover w-full h-48"
        />
      ) : null}
      <CardHeader>
        <div className="flex items-center gap-4">
          {!isBlogPost && (
            <Avatar className="w-16 h-16 border-2 border-primary">
              <AvatarImage src={image} alt={name} data-ai-hint={hint} />
              <AvatarFallback>{name.substring(0, 2)}</AvatarFallback>
            </Avatar>
          )}
          <div>
            <p className="font-headline font-bold text-lg">{name}</p>
            <p className="text-sm text-primary font-semibold">{type}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground font-body">
          {story}
        </blockquote>
      </CardContent>
      {isBlogPost && (
        <CardFooter>
            <a href="#" className="font-bold text-primary hover:underline font-body">Read More &rarr;</a>
        </CardFooter>
      )}
    </Card>
  );
}
