# Ximpul - Vending Machine Website

A modern, responsive website for the Ximpul Flow water bottle vending machine. This is a **frontend-only** project showcasing the product with a clean, professional design.

## 🚀 Features

- **Responsive Design** - Works perfectly on all devices
- **Modern UI** - Built with shadcn/ui components
- **Product Showcase** - Interactive product gallery and features
- **Contact Forms** - Customer inquiry forms (display only)
- **Product Configurator** - Interactive product selection (display only)
- **SEO Optimized** - Proper meta tags and structure

## 🛠️ Development Setup

To run this project locally, you need Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

```sh
# Clone the repository
git clone https://github.com/researcherasif/Vending_Machine_X1.git

# Navigate to the project directory
cd Vending_Machine_X1

# Install dependencies
npm install

# Start the development server
npm run dev
```

The development server will start on `http://localhost:8880`

## 📦 Build for Production

```sh
# Build the project
npm run build

# Preview the build
npm run preview
```

## 🔧 Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn/ui** - Modern component library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Framer Motion** - Smooth animations

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── buy/            # Product configurator components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── types/              # TypeScript type definitions
```

## 🎨 Key Components

- **Hero Section** - Eye-catching landing area
- **Product Features** - Detailed feature showcase
- **Product Gallery** - Interactive image carousel
- **Buy Section** - Product configurator (display only)
- **Contact Form** - Customer inquiry form (display only)
- **FAQ Section** - Frequently asked questions

## 📝 Note

This is a **display-only website**. All interactive features like order submission and contact forms are disabled and show informational messages. The project has been cleaned of all database and backend functionality to serve as a pure frontend showcase.

## 🚀 Deployment

This project can be deployed to any static hosting service:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

## 📄 License

This project is for demonstration purposes.