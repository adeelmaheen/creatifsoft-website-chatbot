# Creatif Soft Website & AI Chatbot

A modern, high-performance digital agency website built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. This project features a responsive design, smooth animations, and a fully integrated AI chatbot powered by **Google Gemini** via the **Vercel AI SDK**.

## 🚀 Features

- **Modern Tech Stack**: Built on the latest Next.js 16 (App Router) and React 19.
- **AI Chatbot**: Integrated floating chatbot capable of streaming responses using Google's Generative AI (`gemini-2.5-flash`).
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop.
- **Dynamic UI Components**:
  - **Hero Section**: Animated infinity loop graphic and project carousel.
  - **Services Grid**: Detailed service offerings with hover effects.
  - **Portfolio**: Grid layout showcasing projects with overlay effects.
  - **Testimonials**: Interactive carousel using Embla Carousel.
  - **Team & Agency Sections**: Informative sections about the company.
- **Styling**: Utility-first styling with Tailwind CSS and `tailwindcss-animate`.
- **Icons**: Comprehensive icon set using `lucide-react`.

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI (Primitives for Accordions, Dialogs, etc.)
- **AI Integration**: Vercel AI SDK + Google AI SDK
- **Form Handling**: React Hook Form + Zod
- **Carousel**: Embla Carousel

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18.17.0 or higher recommended)
- npm, yarn, or pnpm

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd creatifsoft-website-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the root directory of the project. You need a Google Generative AI API key for the chatbot to function.

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key_here
   ```

   > **Note:** You can obtain an API key from Google AI Studio.

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

   Open http://localhost:3000 with your browser to see the result.

## 📁 Project Structure

```
├── app/
│   ├── api/chat/route.ts    # API route for handling AI chat streams
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main landing page
├── components/
│   ├── ui/                  # Reusable UI components (Buttons, Inputs, etc.)
│   ├── agency-section.tsx   # "Creative" agency section
│   ├── chatbot.tsx          # AI Chatbot component logic and UI
│   ├── cta-section.tsx      # Call to Action section
│   ├── footer.tsx           # Site footer
│   ├── hero-section.tsx     # Main hero section with animations
│   ├── navbar.tsx           # Responsive navigation bar
│   ├── portfolio-section.tsx# Portfolio grid
│   ├── services-section.tsx # Services list
│   ├── team-section.tsx     # Team members section
│   └── testimonials-section.tsx # Client reviews carousel
├── lib/
│   └── utils.ts             # Utility functions (cn, etc.)
├── public/                  # Static assets (images, icons)
└── ...config files          # tailwind.config, tsconfig, etc.
```

## 🤖 Chatbot Configuration

The chatbot logic is located in `app/api/chat/route.ts`. It uses the `streamText` function from the AI SDK to communicate with Google's Gemini model.

To modify the system prompt or model behavior, edit the `POST` function in `route.ts`.

## 📄 License

This project is for educational and demonstration purposes.

---
© 2024 Creatif Soft. All rights reserved.