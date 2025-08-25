# EduBridge Connect

This is a Next.js project for EduBridge Connect, a web application for an NGO that provides educational resources.

## About the Project

EduBridge Connect is a platform dedicated to providing accessible education to everyone. It offers a variety of courses, success stories, and opportunities for users to get involved through volunteering and donations. The project also includes an AI-powered tool to automatically generate image descriptions, enhancing accessibility.

## Core Features

- **Homepage:** A welcoming homepage with a hero section showcasing the NGO's mission and impact.
- **About Us Section:** An "About Us" section with a mission statement, impact timeline, and founder's story.
- **Courses Page:** A "Programs/Courses" page with a grid layout, subject filters, and course cards with "Enroll Free" buttons. It also includes a voice narration option.
- **Get Involved Section:** A "Get Involved" section with a volunteer sign-up form, donation options, and a showcase for corporate partners.
- **Impact Stories Page:** An "Impact Stories" page featuring student success stories, blog posts, and social media feeds.
- **Contact Section:** A "Contact Us" form and a link for WhatsApp support.
- **AI-Powered Image Descriptions:** An AI tool to automatically generate alt text and brief descriptions for newly uploaded images based on their visual content.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn/UI](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) and [Zod](https://zod.dev/)
- **AI:** [Genkit](https://firebase.google.com/docs/genkit)
- **Backend:** [Firebase](https://firebase.google.com/)
- **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v20 or later)
- npm

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/your_username/edubridge-connect.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Run the development server
   ```sh
   npm run dev
   ```
Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Project Structure

The project follows a standard Next.js App Router structure:

- **`src/app`**: Contains the main application pages.
- **`src/components`**: Contains reusable React components.
- **`src/components/ui`**: Contains UI components from Shadcn/UI.
- **`src/lib`**: Contains utility functions.
- **`src/ai`**: Contains the Genkit AI flows.
- **`public`**: Contains static assets like images and videos.
- **`docs`**: Contains project documentation, including the `blueprint.md` file.

## Style Guidelines

- **Primary Color:** `#4285F4` (Blue)
- **Background Color:** `#E3F2FD` (Light Blue)
- **Accent Color:** `#FFEB3B` (Yellow)
- **Headings Font:** 'Poppins' (sans-serif)
- **Body Text Font:** 'PT Sans' (sans-serif)
- **Icons:** Lucide React (rounded style)
- **Accessibility:** High contrast for all text and UI elements.