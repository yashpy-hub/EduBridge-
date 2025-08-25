'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Award, BookOpen, Briefcase, Send, Users } from 'lucide-react';
import Link from 'next/link';
import { GetInvolvedSection } from '@/components/get-involved-section';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const timelineEvents = [
    { year: '2018', event: 'Founded with a mission to provide free education.', icon: <BookOpen className="size-6 text-primary" /> },
    { year: '2020', event: 'Reached 1,000 students across 5 cities.', icon: <Users className="size-6 text-primary" /> },
    { year: '2022', event: 'Partnered with 10+ corporations for skill development programs.', icon: <Briefcase className="size-6 text-primary" /> },
    { year: '2024', event: 'Launched online platform to scale our impact globally.', icon: <Award className="size-6 text-primary" /> },
  ];

  const form = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.current) {
      emailjs.sendForm('service_ulroztr', 'template_1r9wyym', form.current, 'Ghzb7FbKl2QdBXLi8')
        .then((result) => {
            console.log(result.text);
            toast({ title: 'Success!', description: 'Message sent successfully.' });
        }, (error) => {
            console.log(error.text);
            toast({ title: 'Error!', description: 'Failed to send message.', variant: 'destructive' });
        });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="w-full py-20 md:py-32 lg:py-40 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
                  EduBridge Connect: Bridging Gaps, Building Futures.
                </h1>
                <p className="max-w-[600px] text-foreground md:text-xl font-body">
                  We are a non-profit organization dedicated to providing accessible, quality education and skill development programs to underprivileged communities worldwide.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                    <Link href="/courses">Explore Our Courses</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                     <Link href="/#get-involved">Get Involved</Link>
                  </Button>
                </div>
              </div>
              <video
                src="/Skill_Building_for_Tech_Careers.mp4"
                width="600"
                height="400"
                autoPlay
                muted
                loop
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full"
              />
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Our Story and Mission</h2>
              <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Our mission is to empower individuals through education, enabling them to create a better future for themselves and their communities.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Founder's Vision</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col sm:flex-row items-center gap-6 font-body">
                         <Avatar className="w-24 h-24">
                            <AvatarImage src="/GANESH.jpg" alt="Founder's Photo" />
                            <AvatarFallback>GP</AvatarFallback>
                        </Avatar>
                        <p className="text-muted-foreground">
                            "I started EduBridge Connect with a simple belief: that talent is everywhere, but opportunity is not. Our goal is to bridge that gap and unlock the potential within every individual, regardless of their background. Education is the most powerful tool for change, and we are committed to making it accessible to all." <br/>- Ganesh Jadhav, Founder
                        </p>
                    </CardContent>
                </Card>
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Impact Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4 font-body">
                            {timelineEvents.map((item, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="flex items-center justify-center bg-primary/10 rounded-full size-10 p-2">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="font-bold">{item.year}</p>
                                        <p className="text-muted-foreground">{item.event}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>
        
        <GetInvolvedSection />

        {/* Contact Section */}
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight text-primary">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Have questions or want to collaborate? We'd love to hear from you.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-4">
              <form ref={form} onSubmit={sendEmail} className="flex flex-col space-y-2">
                <Input name="user_name" placeholder="Your Name" required/>
                <Input type="email" name="user_email" placeholder="Your Email" required/>
                <Textarea name="message" placeholder="Your Message" required/>
                <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                  <Send className="mr-2"/> Send Message
                </Button>
              </form>
               <Button variant="link" asChild>
                 <a href="https://wa.me/919657143027" target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:text-green-700">
                    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="size-5 mr-2 fill-current"><title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.075-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    Support on WhatsApp
                 </a>
               </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
