import React, { useEffect, useState } from "react";

const slides = [
  {
    title: "Fitness & Health Training",
    description:
      "Track your workouts, check your BMI and get a simple diet and workout plan.",
    button: "Get Started",
    buttonColor: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Advanced Workouts & Tracking",
    description:
      "Track your progress, improve strength, and reach your fitness goals with ease.",
    button: "Learn More",
    buttonColor: "bg-teal-500 hover:bg-teal-600",
  },
  {
    title: "Personalized Plans",
    description:
      "Get workout and diet plans based on your body type and goal.",
    button: "Join Now",
    buttonColor: "bg-purple-500 hover:bg-purple-600",
  },
];

export default function FitnessHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  return (
    <section className='min-h-[80vh] flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gradient-to-r from-blue-200 via-teal-200 to-purple-200'>
      <div className='md:w-1/2 text-center md:text-left'>
        <h1 className='text-5xl font-bold text-gray-900 leading-tight mb-6'>
          {slide.title}
        </h1>
        <p className='text-lg text-gray-700 mb-6'>{slide.description}</p>
        <button
          className={`${slide.buttonColor} text-white px-6 py-3 rounded shadow transition duration-300`}
        >
          {slide.button}
        </button>
        <div className='flex gap-2 mt-6 justify-center md:justify-start'>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-3 w-3 rounded-full ${
                i === index ? "bg-gray-900" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      <div className='md:w-1/2 mt-10 md:mt-0 flex justify-center'>
        <img
          src='/download.jpeg'
          alt='Fitness Training'
          className='w-full max-w-md max-h-[28rem] object-contain'
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
    </section>
  );
}