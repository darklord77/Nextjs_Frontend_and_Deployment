# BookVerse - Next.js Frontend

A modern bookstore frontend built with Next.js, featuring a beautiful UI with Tailwind CSS and smooth animations with Framer Motion.

## Features

- 🏠 **Home Page** - Hero section with featured books slider and categories
- 📚 **Books Page** - Browse all available books with beautiful cards
- ℹ️ **About Page** - Learn about BookVerse and our mission
- 📞 **Contact Page** - Get in touch with contact form and info
- 🛠️ **Services Page** - Discover all our services
- 🔐 **Auth Pages** - Login and Signup forms (frontend only)
- 🛒 **Cart Page** - Shopping cart with item management
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI** - Gradient themes and smooth animations

## Tech Stack

- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd bookstore-nextjs
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Run the development server
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment on Vercel

### Method 1: Vercel CLI

1. Install Vercel CLI
\`\`\`bash
npm i -g vercel
\`\`\`

2. Login to Vercel
\`\`\`bash
vercel login
\`\`\`

3. Deploy
\`\`\`bash
vercel
\`\`\`

### Method 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and deploy

### Method 3: Drag & Drop

1. Build the project
\`\`\`bash
npm run build
\`\`\`

2. Go to [vercel.com](https://vercel.com)
3. Drag and drop the \`.next\` folder

## Project Structure

\`\`\`
bookstore-nextjs/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── books/             # Books listing page
│   ├── cart/              # Shopping cart page
│   ├── contact/           # Contact page
│   ├── login/             # Login page
│   ├── services/          # Services page
│   ├── signup/            # Signup page
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/            # Reusable components
│   ├── Footer.js          # Footer component
│   └── Navbar.js          # Navigation component
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
\`\`\`

## Pages Overview

### Home Page (/)
- Hero section with BookVerse branding
- Featured books slider with auto-rotation
- Category browsing cards
- Best sellers and new arrivals sections
- Call-to-action section

### Books Page (/books)
- Grid layout of all available books
- Book cards with images, titles, authors, and prices
- Category tags and hover effects

### About Page (/about)
- Company story and mission
- Feature highlights with icons
- Professional layout with gradients

### Contact Page (/contact)
- Contact information cards
- Contact form with validation
- Responsive design

### Services Page (/services)
- Service cards with descriptions
- Feature lists for each service
- Call-to-action section

### Auth Pages (/login, /signup)
- Clean, centered forms
- Form validation
- Responsive design
- Frontend-only (no backend integration)

### Cart Page (/cart)
- Shopping cart items display
- Quantity controls
- Order summary
- Empty cart state

## Customization

### Colors
The project uses a consistent indigo-to-purple gradient theme. You can customize colors in \`tailwind.config.js\`.

### Fonts
- Display font: Playfair Display (for headings)
- Body font: Inter (for content)

### Images
All images use Unsplash URLs for demo purposes. Replace with your actual book images.

## Environment Variables

No environment variables are required for the frontend-only version.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.