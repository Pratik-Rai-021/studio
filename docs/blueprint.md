# **App Name**: BookWise Events

## Core Features:

- User Authentication: Securely authenticate users using Firebase Auth with email/password, phone/OTP, and social logins.
- Vendor Onboarding: Enable vendors to register and upload necessary business documents for verification, with admin approval workflow.
- AI-Powered Event Concierge: A tool that can use user inputs for requirements, preferences, and constraints to intelligently recommend vendors and event packages. It utilizes data on vendor ratings, pricing, availability, and past user feedback to generate personalized recommendations. Users can fine-tune their needs and the AI model refines its results dynamically.
- Category & Vendor Browsing: Allow users to browse service categories and filter vendors based on price, rating, and location.
- Booking Management: Enable users to book vendors with date/time picker and integrate Razorpay for secure partial payments.
- Call Masking and Breach Detection: When a user calls a vendor through the platform, the actual phone numbers of the user and vendor remain hidden from each other. Instead, the platform assigns temporary, masked phone numbers for the call.  Additionally, a LLM checks user to vendor communications for terms like "My Personal Phone Number is", or requests like "Whatsapp me directly at".  In such cases the user and the vendor would receive warnings.
- Vendor Dashboard & Analytics: Provide vendors with a dashboard to manage leads, bookings, services, earnings, and payout history.
- Admin Dashboard: Admin interface for reviewing vendor applications, managing bookings, handling damage claims, and generating reports using Chart.js.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) to convey sophistication and reliability, relevant for event planning.
- Background color: Light gray (#F0F2F5), a very desaturated near-tone of the primary color to give a light, modern, clean background for content.
- Accent color: Electric blue (#3F51B5) for interactive elements like buttons and links, creating contrast and visual interest.
- Headline font: 'Playfair', a modern serif with an elegant, fashionable, high-end feel.
- Body font: 'PT Sans' will be used for the body to improve readability since it is a better option for longer pieces of text. 'PT Sans' is a humanist sans-serif that combines a modern look and a little warmth or personality.
- Code font: 'Source Code Pro' for displaying code snippets within documentation or vendor details.
- Use consistent and themed icons for service categories (DJ, Tent, Catering) to enhance visual appeal.
- Subtle fade-in and slide-up animations using Framer Motion for components like ServiceCard and VendorCard on page load and hover.
- Implement a responsive and mobile-friendly layout using Tailwind CSS grid and flexbox.