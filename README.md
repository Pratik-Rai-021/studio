# EventDeck Events - Event Planning Marketplace

EventDeck Events is a modern, full-stack web application designed to be a one-stop marketplace for event planning in Hyderabad, India. It connects users with a wide range of vendors for weddings, corporate events, and parties, while also providing a platform for volunteers to find event opportunities. The platform is built with a focus on trust, security, and a seamless user experience, incorporating features like AI-powered recommendations, secure payments, and privacy-focused communication.

## ✨ Key Features

- **Vendor Marketplace**: Browse and book vendors across various categories like Catering, Decor, Entertainment, and more.
- **AI-Powered Concierge**: Get intelligent vendor and package recommendations based on your event requirements, preferences, and constraints.
- **AI Chatbot**: An interactive AI assistant to help users with their queries about the platform, vendors, and policies.
- **Secure Bookings & Payments**: Integrated with Razorpay for secure transactions, with a booking confirmation and payment flow.
- **User & Vendor Authentication**: Separate, secure login and signup flows for users, vendors, and volunteers using Firebase Authentication.
- **Responsive Dashboards**:
    - **Vendor Dashboard**: Manage services, view bookings, track payouts, and complete compliance checklists.
    - **Volunteer Dashboard**: Find available events, track earnings, and manage profile settings.
- **Privacy-Focused Communication**: Features call masking and monitors communications for policy breaches to ensure user privacy and safety.
- **Comprehensive Settings**: Detailed settings pages for users, vendors, and volunteers to manage their profiles, preferences, and compliance requirements.
- **Modern, Responsive Design**: A beautiful and intuitive user interface built with ShadCN UI, Tailwind CSS, and Framer Motion, fully responsive across all devices.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Backend Services**: [Firebase](https://firebase.google.com/)
    - **Authentication**: Firebase Authentication (Email/Password)
    - **Database**: Firestore (for user data, vendors, bookings, etc.)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit) with Google's Gemini models.
- **Form Management**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.

## 🏁 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/eventdeck-events.git
    cd eventdeck-events
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up Firebase:**
    - Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    - Enable **Authentication** (with Email/Password provider) and **Firestore**.
    - Copy your Firebase project configuration and paste it into `src/firebase/config.ts`.
    - Set up your Firestore security rules by copying the contents of `firestore.rules` into your project's rules in the Firebase console.

4.  **Set up Environment Variables:**
    - Create a `.env` file in the root of the project.
    - Add your Genkit/Gemini API key if you are using the AI features:
    ```
    GEMINI_API_KEY=your_google_ai_studio_api_key
    ```

### Running the Application

1.  **Run the development server:**
    ```sh
    npm run dev
    ```

2.  **Run the Genkit development server (in a separate terminal):**
    ```sh
    npm run genkit:dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📂 Folder Structure

The project follows a standard Next.js App Router structure:
