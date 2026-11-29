# Smart Queue Management
September 2026 · Software
Book a digital token, follow the live queue, and see which counter to visit when your turn arrives.

## Overview
SmartQueue grew out of a hospital waiting-room question: if three people are ahead of me, do I need to stand by the counter? The app connects a numbered token to a service, a location and a live queue. The same booking flow can serve a hospital department, a bank or a government office.

## How it works
Visitors sign in, choose a service and request a token or reserve an appointment slot. The live queue shows the token currently being served. As staff call the next visitor, the app updates the queue and tells the visitor which counter to approach.

## Architecture
The frontend listens for server-sent events from an Express API running on Node.js. It can also poll for updates when the event stream is unavailable. Supabase PostgreSQL stores booking data, and the project includes an in-memory database option for local development.

## Gallery
The sign-in screen brings account creation and returning visitors into one flow.
![SmartQueue sign-in with email and password beside hospital, passport and bank tokens](preview/01-sign-in.webp)

The notifications view shows the difference between an approaching turn and a call to a specific counter.
![SmartQueue phone preview with arrival, upcoming-turn and counter alerts](preview/02-notifications.webp)

The abuse-prevention view demonstrates how the app interprets pointer activity alongside booking limits and check-in rules.
![SmartQueue human-signal gauge beside its booking and check-in rules](preview/03-human-signal.webp)

## Team
Varun Kumar Reddy — Web Developer

Prabhat Yadav — Web Developer

Prabal Yadav — Information & Documentation

Santhosh

## Project links
[View source on GitHub](https://github.com/prabhatyadav-01/smart_Queue)
[Explore the live SmartQueue demo](https://smart-queue-test.vercel.app/)
