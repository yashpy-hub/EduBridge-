'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function PartnerRegistrationPage() {
  const form = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.current) {
      emailjs.sendForm('service_ulroztr', 'template_1r9wyym', form.current, 'Ghzb7FbKl2QdBXLi8')
        .then((result) => {
            console.log(result.text);
            toast({ title: 'Success!', description: 'Registration submitted successfully.' });
        }, (error) => {
            console.log(error.text);
            toast({ title: 'Error!', description: 'Failed to submit registration.', variant: 'destructive' });
        });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section id="partner-registration" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Become a Corporate Partner</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Fill out the form below to start the process of becoming a corporate partner.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:gap-12 lg:max-w-2xl mt-12">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Registration Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <form ref={form} onSubmit={sendEmail} className="space-y-4">
                    <Input name="company_name" placeholder="Company Name" required />
                    <Input name="contact_person" placeholder="Contact Person" required />
                    <Input type="email" name="user_email" placeholder="Work Email" required />
                    <Input name="phone_number" placeholder="Phone Number" />
                    <Textarea name="message" placeholder="Tell us about your company and why you want to partner with us" required />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                      <Send className="mr-2"/> Submit Registration
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
