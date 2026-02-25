# Sayan Paul - Portfolio Website

A modern, professional portfolio website built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Dark Theme Design** - Professional slate theme with orange/amber accents
- **Responsive Layout** - Works perfectly on all devices
- **Smooth Navigation** - Sticky header with smooth scrolling between sections
- **Professional Sections** - Hero, About, Education, Research, Projects, Awards, Leadership, Skills, Contact
- **Modern UI Components** - Built with Shadcn-ui components
- **Image Placeholders** - Ready for your personal photos and project images

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Start Development Server**
   ```bash
   pnpm run dev
   # or
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # All React components
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Education.tsx   # Education section
│   ├── Research.tsx    # Research experience
│   ├── Projects.tsx    # Academic projects
│   ├── Awards.tsx      # Awards & achievements
│   ├── Leadership.tsx  # Leadership roles
│   ├── Skills.tsx      # Technical skills
│   ├── Contact.tsx     # Contact information
│   ├── Navigation.tsx  # Navigation bar
│   └── Footer.tsx      # Footer section
├── pages/              # Page components
├── lib/                # Utility functions
└── App.tsx             # Main application component
```

## 🎨 Customization

### Changing Colors
The website uses an orange/amber color scheme. To change colors:

1. Search for color classes like `text-orange-400`, `bg-orange-500`, etc.
2. Replace with your preferred Tailwind colors
3. Update gradients in the same way

### Adding Your Content
1. **Personal Information** - Update Hero.tsx with your details
2. **Profile Images** - Replace image placeholders with your photos
3. **Research/Projects** - Modify the data arrays in respective components
4. **Skills** - Update the skills arrays in Skills.tsx

### Adding Real Images
Place your images in the `public/` folder and reference them like:
```jsx
<img src="/images/Image.jpg" alt="Description" />
```

## 🛠️ Built With

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server  
- **Tailwind CSS** - Styling framework
- **Shadcn-ui** - UI component library
- **Lucide React** - Icon library
- **React Router** - Navigation
- **TanStack Query** - State management

## 📦 Available Scripts

```bash
# Development
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint

# Type checking
pnpm run type-check
```

## 🚀 Deployment

1. Build the project:
   ```bash
   pnpm run build
   ```

2. The `dist` folder contains the production-ready files

3. Deploy to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - Your own server

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Support

If you need help customizing the website or have questions, feel free to reach out!

---

**Built with ❤️ for Sayan Paul**