"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Briefcase, DollarSign, Handshake } from 'lucide-react';

export function GetInvolvedSection() {
    const partners = [
                { name: 'TechCorp', logo: '/Techcrop.png', hint: 'company logo' },,
        { name: 'Innovate LLC', logo: '/INNO.jpg', hint: 'company logo' },
        { name: 'Future Solutions', logo: '/future.jpg', hint: 'company logo' },
        { name: 'Global Good', logo: '/global.png', hint: 'company logo' },
    ];
    
    return (
        <section id="get-involved" className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Make a Difference</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Your support can change lives. Join us as a volunteer, make a donation, or partner with us to expand our reach.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Handshake className="size-8 text-primary"/>
                    <CardTitle className="font-headline">Volunteer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body">
                  <p className="text-muted-foreground">Lend your skills and time. Fill out the form to join our team of passionate volunteers.</p>
                  <form className="space-y-2">
                    <Input placeholder="Your Name" required/>
                    <Input type="email" placeholder="Your Email" required/>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">Sign Up to Volunteer</Button>
                  </form>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                    <DollarSign className="size-8 text-primary"/>
                    <CardTitle className="font-headline">Donate</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body">
                  <p className="text-muted-foreground">Your contribution funds our programs and helps us reach more students.</p>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                    <Link href="/donate">Donate Now</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Briefcase className="size-8 text-primary"/>
                    <CardTitle className="font-headline">Corporate Partners</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body">
                  <p className="text-muted-foreground">We are proud to collaborate with organizations that share our vision.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {partners.map(p => (
                      <Image key={p.name} src={p.logo} width="150" height="60" alt={p.name} data-ai-hint={p.hint} className="aspect-[2/1] object-contain" />
                    ))}
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/partner-registration">Become a Partner</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
    );
}
