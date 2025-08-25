import { ImpactStory } from "@/components/impact-story";
import { Facebook, Twitter, Instagram, Linkedin, Rss } from 'lucide-react';
import { Button } from "@/components/ui/button";

const stories = [
  {
    name: 'Mehak',
    story: "Thanks to EduBridge's web development course, I landed my dream job as a front-end developer. The skills I learned were invaluable.",
    image: '/Mehak.jpeg',
    hint: 'woman portrait',
    type: 'Success Story'
  },
  {
    name: 'The Future of Remote Learning',
    story: 'Explore how online education is breaking down barriers and creating new opportunities for students worldwide. Our latest insights.',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=600',
    hint: 'online learning',
    type: 'Blog Post'
  },
  {
    name: 'Naresh Jadhav',
    story: "The entrepreneurship program gave me the confidence and knowledge to launch my own small business. I'm now my own boss!",
    image: '/NARESH.jpg',
    hint: 'man portrait',
    type: 'Success Story'
  },
  {
    name: '5 Tips for Effective Online Study',
    story: 'Our educators share their top strategies for staying focused and motivated while learning from home. A must-read for all students.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600',
    hint: 'study tips',
    type: 'Blog Post'
  },
    {
    name: 'Kiran Pawar',
    story: "The graphic design course helped me build a professional portfolio. I'm now freelancing and working with clients from around the globe.",
    image: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=150',
    hint: 'woman portrait professional',
    type: 'Success Story'
  },
  {
    name: 'Building a Community of Learners',
    story: 'Discover how we foster collaboration and support among our students, creating a network that lasts a lifetime.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600',
    hint: 'community students',
    type: 'Blog Post'
  },
];

export default function ImpactPage() {
  return (
    <div className="bg-primary/5">
      <div className="container py-12 md:py-20 px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-headline font-bold text-primary sm:text-5xl md:text-6xl">Our Impact</h1>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl font-body">
            Read the stories of change and empowerment from our students and community.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <ImpactStory key={index} {...story} />
          ))}
        </div>

        <div className="mt-20 text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl text-primary">
                Follow Our Journey
            </h2>
            <p className="max-w-md mx-auto mt-2 text-muted-foreground font-body">
                Stay updated with our latest news, events, and stories on social media.
            </p>
            <div className="flex justify-center space-x-4 mt-6">
                <Button variant="ghost" size="icon" aria-label="Twitter"><Twitter className="size-6 text-muted-foreground hover:text-primary" /></Button>
                <Button variant="ghost" size="icon" aria-label="Facebook"><Facebook className="size-6 text-muted-foreground hover:text-primary" /></Button>
                <Button variant="ghost" size="icon" aria-label="Instagram"><Instagram className="size-6 text-muted-foreground hover:text-primary" /></Button>
                <Button variant="ghost" size="icon" aria-label="LinkedIn"><Linkedin className="size-6 text-muted-foreground hover:text-primary" /></Button>
                <Button variant="ghost" size="icon" aria-label="Blog RSS"><Rss className="size-6 text-muted-foreground hover:text-primary" /></Button>
            </div>
        </div>
      </div>
    </div>
  );
}

    