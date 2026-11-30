import React from "react";

const features = [
  {
    title: "BMI & Personalized Plan",
    text: "Enter your age, weight, height and goal to get your BMI with a simple diet and workout plan.",
  },
  {
    title: "AI Health Chat",
    text: "Ask quick questions about diet, workouts, water and sleep and get instant answers.",
  },
  {
    title: "3D Body Viewer",
    text: "Rotate a 3D body model and pick exercises like push-ups, squats and planks to track your workouts.",
  },
  {
    title: "Secure Login",
    text: "Create an account and log in with email, powered by Supabase authentication.",
  },
];

const tech = [
  "React + Vite",
  "Tailwind CSS",
  "Three.js",
  "Spring Boot",
  "Supabase",
  "Docker",
];

const About = () => {
  return (
    <div className='min-h-screen px-6 py-24 text-white'>
      <div className='mx-auto max-w-4xl'>
        <h1 className='mb-4 text-center text-4xl font-bold text-blue-400'>
          About Healthchef
        </h1>
        <p className='mb-12 text-center text-lg text-gray-200'>
          Healthchef is a full-stack health and fitness app that helps you
          understand your body, plan your meals and track your workouts in one
          place. Built by Amrita Singh as a React and Spring Boot project.
        </p>

        <h2 className='mb-6 text-2xl font-semibold text-emerald-400'>
          What you can do
        </h2>
        <div className='mb-12 grid gap-6 md:grid-cols-2'>
          {features.map((f) => (
            <div
              key={f.title}
              className='rounded-xl border border-gray-700 bg-gray-900/70 p-6'
            >
              <h3 className='mb-2 text-xl font-semibold text-white'>
                {f.title}
              </h3>
              <p className='text-gray-300'>{f.text}</p>
            </div>
          ))}
        </div>

        <h2 className='mb-4 text-2xl font-semibold text-emerald-400'>
          Built with
        </h2>
        <div className='flex flex-wrap gap-3'>
          {tech.map((t) => (
            <span
              key={t}
              className='rounded-full bg-blue-500/20 px-4 py-2 text-sm text-blue-200'
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
