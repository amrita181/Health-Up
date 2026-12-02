# Healthchef – Health & Fitness App

Live demo: https://health-up-beta.vercel.app

A full-stack health app with a BMI-based diet and workout plan, a health
chat assistant, a 3D body viewer with exercise tracking, and email login.

## Features
- BMI calculation with a personalised diet and workout plan
- Health chat assistant (rule-based) for diet, workout, water and sleep questions
- 3D body viewer with exercise tracking and history
- Email sign up and login (Supabase Auth)

## Tech stack
React, Vite, Tailwind CSS, Three.js, Spring Boot (Java), Spring Data JPA,
SQLite, Supabase Auth, Docker
Deployed on Vercel (frontend) and Render (backend)

## Run locally
Backend:  cd backend, then .\mvnw spring-boot:run
Frontend: cd frontend, then npm install, then npm run dev

Note: the free backend sleeps when idle, so the first request can take about a minute.
