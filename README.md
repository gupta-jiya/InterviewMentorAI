# InterviewSimulator AI

A comprehensive AI-powered interview preparation platform that helps users practice and perfect their interview skills using advanced AI technology. The application provides personalized interview questions based on user resumes, voice-to-text capabilities, and real-time feedback.

## 🚀 Features

- **AI-Powered Interview Questions**: Generate personalized interview questions based on resume content using Google's Gemini AI
- **Resume Upload & Parsing**: Upload PDF resumes and automatically extract key information
- **Voice-to-Text Recording**: Practice answering questions with voice recording capabilities
- **Real-time Feedback**: Get instant feedback on your interview responses
- **User Authentication**: Secure user management with Clerk authentication
- **Interview History**: Track your interview sessions and progress
- **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS

## 🛠️ Tech Stack

### Frontend

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

### Backend & Database

- **PostgreSQL** - Primary database
- **Drizzle ORM** - Type-safe database toolkit
- **Neon Database** - Serverless PostgreSQL hosting
- **Next.js API Routes** - Backend API endpoints

### AI & External Services

- **Google Gemini AI** - AI-powered interview question generation
- **Clerk** - Authentication and user management
- **PDF2JSON** - PDF parsing and text extraction

### Development Tools

- **Drizzle Kit** - Database migrations and management
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 📁 Project Structure

```
InterviewSimulator AI/
├── app/                          # Next.js App Router
│   ├── (auth)/                  # Authentication routes
│   ├── (root)/                  # Main application routes
│   │   ├── dashboard/           # User dashboard
│   │   ├── interview/           # Interview sessions
│   │   └── layout.tsx          # Root layout
│   ├── api/                     # API endpoints
│   └── layout.tsx              # Root app layout
├── components/                   # Reusable components
│   ├── shared/                  # Common components
│   └── ui/                      # UI component library
├── config/                       # Configuration files
│   ├── database/                # Database schema and config
│   └── AIModal.ts              # AI configuration
├── lib/                         # Utility functions and actions
│   └── actions/                 # Server actions
├── types/                       # TypeScript type definitions
└── public/                      # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL database (or Neon account)
- Google Gemini AI API key
- Clerk account for authentication

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/jiyagupta/InterviewSimulator.AI.git
   cd InterviewSimulator.AI
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

   ```env
   # Database
   NEXT_PUBLIC_DRIZZLE_DATABASE_URL=your_postgresql_connection_string

   # AI
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key

   # Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   # Webhooks
   CLERK_WEBHOOK_SECRET=your_webhook_secret
   ```

4. **Set up the database**

   ```bash
   # Push the schema to your database
   npm run db:push

   # (Optional) Open Drizzle Studio to view/manage data
   npm run db:studio
   ```

5. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

The application uses PostgreSQL with the following main tables:

- **users** - User authentication and profile data
- **resumes** - Resume information and details
- **projects** - Project portfolio items
- **questions** - Generated interview questions
- **userAnswers** - User responses to questions
- **correctAnswers** - Expected/ideal answers
- **suggestions** - AI-generated improvement suggestions

### Database Commands

```bash
# Push schema changes to database
npm run db:push

# Open Drizzle Studio (database GUI)
npm run db:studio

# Generate migrations (if needed)
npx drizzle-kit generate
```

## 🔧 Configuration

### AI Configuration

The AI model is configured in `config/AIModal.ts`:

- Uses Google Gemini 1.5 Flash model
- Configured for JSON responses
- Temperature set to 1 for creative responses
- Max output tokens: 8192

### Authentication

Clerk is used for user authentication:

- Protected routes defined in `middleware.ts`
- Webhook handling for user events
- Session management

## 📱 Key Components

### FileUpload Component

- Handles PDF resume uploads
- Extracts text content using PDF2JSON
- Sends parsed text to AI for structured data extraction

### Form Component

- Editable resume form
- Real-time data updates
- Form validation and submission

### Interview Components

- Question generation based on resume
- Voice recording capabilities
- Real-time feedback system

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

- Ensure environment variables are set
- Run `npm run build` before deployment
- Set up PostgreSQL database connection

## 🔍 API Endpoints

- `POST /api/upload` - File upload handling
- `POST /api/users/[userId]` - User management
- `POST /api/webhooks/clerk` - Clerk webhook handling
- `GET /api/health` - Health check endpoint

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema
npm run db:studio    # Open database GUI
```

### Code Style

- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Implement proper error handling
- Add JSDoc comments for complex functions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👨‍💻 Owner

**Jiya Gupta** - Founder & Lead Developer

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/jiyagupta/InterviewSimulator.AI/issues) page
2. Create a new issue with detailed description
3. Include error logs and steps to reproduce

## 🔮 Roadmap

- [ ] Multi-language support
- [ ] Video interview simulation
- [ ] Advanced analytics dashboard
- [ ] Integration with job platforms
- [ ] Mobile app development
- [ ] AI-powered resume optimization

---

**Built with ❤️ using Next.js, TypeScript, and AI technology**
