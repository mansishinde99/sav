# Savira Systek - Industrial and Warehouse Safety Solutions

A modern, responsive React single-page application for Savira Systek, showcasing industrial and warehouse safety solutions and Industry 4.0 solutions.

## 🚀 Features

- **Modern React + TypeScript**: Built with React 19 and TypeScript for type safety
- **React Router**: Client-side routing for seamless navigation
- **Responsive Design**: Fully responsive layout that works on all devices
- **CSS Modules**: Scoped styling with CSS modules for maintainability
- **SEO-Friendly**: Proper meta tags and semantic HTML structure
- **Reusable Components**: Modular component architecture
- **Product Showcase**: Interactive product carousel and detailed product pages
- **Blog Section**: Blog listing and detail pages
- **Contact Form**: Functional contact form with validation
- **WhatsApp Integration**: Quick contact via WhatsApp button

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Savira-Systex
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button/
│   ├── Container/
│   ├── Header/
│   ├── Footer/
│   ├── Hero/
│   ├── ProductsCarousel/
│   ├── BlogSection/
│   └── ContactForm/
├── pages/              # Page components
│   ├── Home/
│   ├── WhySavira/
│   ├── Products/
│   ├── ProductDetail/
│   ├── Manufacturing/
│   ├── Blog/
│   ├── BlogDetail/
│   └── Contact/
├── data/               # Static data
│   ├── products.ts
│   ├── blog.ts
│   └── company.ts
├── types/              # TypeScript type definitions
│   ├── index.ts
│   └── components.ts
├── styles/             # Global styles
├── App.tsx            # Main app component with routing
└── main.tsx           # Application entry point
```

## 🎨 Styling

The project uses CSS Modules for component-scoped styling. Each component has its own `.module.css` file for isolated styles.

### Color Palette

- **Primary**: #ffc107 (Golden Yellow)
- **Background Dark**: #1a1a1a
- **Background Light**: #ffffff
- **Text Dark**: #1a1a1a
- **Text Light**: #ffffff
- **Accent**: #333

## 📱 Pages

- **Home** (`/`): Hero section, products carousel, blog section, and contact form
- **Why Savira** (`/why-savira`): Company information and values
- **Products** (`/products`): List of all products
- **Product Detail** (`/products/:slug`): Individual product details
- **Manufacturing** (`/manufacturing`): Manufacturing solutions
- **Blog** (`/blog`): Blog posts listing
- **Blog Detail** (`/blog/:slug`): Individual blog post
- **Contact** (`/contact`): Contact form and company information

## 🔧 Technologies Used

- **React 19**: UI library
- **TypeScript**: Type safety
- **React Router DOM**: Client-side routing
- **Vite**: Build tool and dev server
- **CSS Modules**: Scoped CSS styling

## 📝 TypeScript

All components are fully typed with TypeScript. Type definitions are located in the `src/types/` directory.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is proprietary and confidential.

## 👥 Contact

- **Email**: marketing@savirasystek.com
- **Phone**: +91 84848 99613
- **Location**: Pune, Maharashtra, India

## 🚀 Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Build: `npm run build`
3. Deploy: `netlify deploy --prod --dir=dist`

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## 🔄 Future Enhancements

- [ ] Add image optimization
- [ ] Implement search functionality
- [ ] Add animations and transitions
- [ ] Integrate with CMS for content management
- [ ] Add multi-language support
- [ ] Implement form submission backend
- [ ] Add analytics integration

---

**Note**: This is a frontend-only application. Form submissions are currently simulated. For production use, integrate with a backend API.
