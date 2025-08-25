"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/course-card';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const courses = [
  {
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600',
    hint: 'web development',
    category: 'Technology',
  },
  {
    title: 'Digital Marketing Essentials',
    description: 'Master SEO, social media marketing, and content strategy.',
    image: '/Digital Marketing Essentials.jpg',
    hint: 'digital marketing',
    category: 'Business',
  },
  {
    title: 'Graphic Design for Beginners',
    description: 'Unleash your creativity with the basics of graphic design using free tools.',
    image: '/DESIGN.jpg',
    hint: 'graphic design',
    category: 'Arts',
  },
  {
    title: 'Financial Literacy & Planning',
    description: 'Gain essential skills in budgeting, saving, and investing for a secure future.',
    image: '/Financial.jpeg',
    hint: 'finance planning',
    category: 'Life Skills',
  },
  {
    title: 'Advanced Python Programming',
    description: 'Dive deep into Python for data science, machine learning, and more.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600',
    hint: 'python code',
    category: 'Technology',
  },
  {
    title: 'Entrepreneurship 101',
    description: 'Learn how to turn your business idea into a reality, from planning to launch.',
    image: '/Entrepreneurship.jpg',
    hint: 'business startup',
    category: 'Business',
  },
  {
    title: 'Creative Writing Workshop',
    description: 'Explore different forms of writing and find your unique voice.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600',
    hint: 'writing journal',
    category: 'Arts',
  },
  {
    title: 'Public Speaking & Communication',
    description: 'Build confidence and learn to deliver impactful presentations.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600',
    hint: 'public speaking',
    category: 'Life Skills',
  },
];

const categories = ['All', 'Technology', 'Business', 'Arts', 'Life Skills'];

export default function CoursesPage() {
  const [filter, setFilter] = useState('All');

  const filteredCourses = filter === 'All' ? courses : courses.filter(course => course.category === filter);

  return (
    <div className="container py-12 md:py-20 px-4 md:px-6">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-headline font-bold text-primary sm:text-5xl md:text-6xl">Our Programs</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl font-body">
          Explore our wide range of free courses designed to equip you with the skills for tomorrow.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="bg-primary/10">
            {categories.map(category => (
              <TabsTrigger key={category} value={category} className="font-body data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCourses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
    </div>
  );
}

    