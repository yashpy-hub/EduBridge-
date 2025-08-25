import Link from "next/link";
import { BookHeart, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-primary/10 py-8">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <BookHeart className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">EduBridge Connect</span>
            </Link>
            <p className="text-sm text-muted-foreground font-body">
              Connecting futures, bridging gaps in education.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 col-span-2">
            <div>
              <h4 className="font-headline font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-1 font-body">
                <li><Link href="/#about" className="text-sm hover:underline">About Us</Link></li>
                <li><Link href="/courses" className="text-sm hover:underline">Courses</Link></li>
                <li><Link href="/impact" className="text-sm hover:underline">Impact Stories</Link></li>
                <li><Link href="/#contact" className="text-sm hover:underline">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-2">Get Involved</h4>
              <ul className="space-y-1 font-body">
                <li><Link href="/#get-involved" className="text-sm hover:underline">Volunteer</Link></li>
                <li><Link href="/#get-involved" className="text-sm hover:underline">Donate</Link></li>
                <li><Link href="/#get-involved" className="text-sm hover:underline">Partnerships</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-2">Legal</h4>
              <ul className="space-y-1 font-body">
                <li><Link href="#" className="text-sm hover:underline">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row items-center justify-center">
          <p className="text-sm text-muted-foreground font-body">&copy; 2025 EduBridge Connect Developed by Team Spark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
