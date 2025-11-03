# Jacky Robin - Modern SvelteKit PWA Template

🚀 **A production-ready SvelteKit PWA template with responsive install prompts, TypeScript, Tailwind CSS, and modern development setup.**

![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

- 🎯 **PWA Ready** - Service worker, web manifest, and install prompts
- 📱 **Responsive Install Prompts** - Different UI for mobile and desktop
- 🎨 **Modern UI** - Tailwind CSS with Skeleton UI components
- 🔥 **Svelte 5** - Latest Svelte features with runes
- 📝 **TypeScript** - Full type safety
- 🛠️ **Development Tools** - ESLint, Prettier, and hot reload
- 🎭 **Dark Mode** - Built-in dark/light theme support
- 🔄 **Auto-resize Detection** - Install prompts adapt to screen size
- 💾 **Offline Support** - Service worker with caching
- 🌐 **SEO Optimized** - Meta tags and proper structure

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone this template**
```bash
git clone https://github.com/jackyroben/jackyroben.git my-new-project
cd my-new-project
```

2. **Install dependencies**
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## 📱 PWA Features

### Install Prompts
- **Desktop**: Compact install card in top-right corner
- **Mobile**: Full-screen slide-up install popup with benefits
- **Auto-resize**: Prompt automatically adapts when resizing browser
- **Persistence**: Works across browser sessions
- **Dismissal**: Smart localStorage handling

### PWA Criteria Met
✅ **HTTPS Ready** - Works on localhost and secure domains  
✅ **Service Worker** - Registered and activated  
✅ **Web Manifest** - Properly configured  
✅ **Responsive Design** - Mobile-first approach  
✅ **Installable** - Meets all PWA installation criteria  

## 🛠️ Development

### Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run check        # Type checking
npm run check:watch  # Type checking with watch mode
npm run format       # Format code with Prettier
npm run lint         # Run ESLint and Prettier
```

### Project Structure

```
jackyroben/
├── src/
│   ├── lib/              # Shared components and utilities
│   ├── routes/           # SvelteKit pages and layouts
│   │   ├── +layout.svelte     # Root layout with PWA setup
│   │   ├── +page.svelte       # Home page
│   │   ├── login/             # Login page
│   │   └── signup/            # Signup page
│   ├── app.css          # Global styles
│   ├── app.html         # HTML template
│   └── app.d.ts         # Type definitions
├── static/              # Static assets
├── .svelte-kit/         # SvelteKit build files
├── vite.config.ts       # Vite configuration with PWA
├── svelte.config.js     # SvelteKit configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── package.json         # Dependencies and scripts
```

## ⚙️ Configuration

### PWA Settings

Update `vite.config.ts` to customize PWA settings:

```typescript
SvelteKitPWA({
  manifest: {
    name: 'Your App Name',
    short_name: 'App',
    description: 'Your app description',
    theme_color: '#9333ea',
    background_color: '#ffffff',
    display: 'standalone',
    orientation: 'portrait',
    scope: '/',
    start_url: '/',
    icons: [
      {
        src: 'icon-192x192.png',
        sizes: '192x192',
        type: 'image/png'
      }
    ]
  },
  strategies: 'generateSW',
  devOptions: {
    enabled: true,
    type: 'module'
  }
})
```

### Customizing Install Prompts

The install prompt logic is in `src/routes/+layout.svelte`:

- **Mobile detection**: `window.innerWidth <= 768`
- **Install button**: `installPWA()` function
- **Dismissal handling**: `dismissMobileInstallPrompt()` function
- **Resize detection**: Automatic mobile/desktop switching

## 🎨 Styling

### Tailwind CSS
- Uses Tailwind CSS v4.1.14
- Dark mode support built-in
- Responsive design utilities
- Custom animations and transitions

### Skeleton UI
- Pre-built components from Skeleton Labs
- Consistent design system
- Accessible and responsive

### Customization
Update `src/app.css` for custom styles:
```css
@import 'tailwindcss';
@plugin '@tailwindcss/forms';
@plugin '@tailwindcss/typography';

/* Your custom styles here */
```

## 📦 Build & Deploy

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment

This template uses `@sveltejs/adapter-auto` which automatically detects the deployment platform. For specific platforms:

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Netlify
```bash
npm run build
# Upload the build/ directory to Netlify
```

#### Node.js
```bash
npm run build
node build
```

## 🔧 Customization Guide

### Changing App Name
1. Update `package.json` - `name` field
2. Update `vite.config.ts` - PWA manifest
3. Update `src/routes/+layout.svelte` - Install prompt text
4. Update `src/routes/+page.svelte` - Page content

### Adding New Pages
Create new files in `src/routes/`:
```
src/routes/
├── about/
│   └── +page.svelte
├── contact/
│   └── +page.svelte
```

### Adding Components
Create components in `src/lib/`:
```svelte
<!-- src/lib/components/MyComponent.svelte -->
<script lang="ts">
  // Your component logic
</script>

<div>
  <!-- Your component template -->
</div>

<style>
  /* Your component styles */
</style>
```

## 🧪 Testing

### PWA Testing
1. **Install Prompts**: Test on different screen sizes
2. **Service Worker**: Check Chrome DevTools > Application > Service Workers
3. **Manifest**: Verify at `/manifest.webmanifest`
4. **Install Process**: Test actual installation on mobile devices

### Browser Testing
- ✅ Chrome (Recommended)
- ✅ Firefox  
- ✅ Safari (iOS PWA installation differs)
- ✅ Edge

## 🐛 Troubleshooting

### Install Prompt Not Showing
1. **Check HTTPS**: PWA requires HTTPS (localhost is exempt)
2. **Service Worker**: Ensure service worker is registered
3. **Manifest**: Verify web manifest is accessible
4. **Browser Support**: Use Chrome for best PWA support

### Build Issues
1. **Clear Cache**: `rm -rf .svelte-kit build`
2. **Reinstall**: `rm -rf node_modules package-lock.json && npm install`
3. **Check Types**: `npm run check`

### Development Issues
1. **Port Conflict**: Kill existing processes on port 5173
2. **Hot Reload**: Check for syntax errors in console
3. **TypeScript**: Ensure all types are properly defined

## 📄 License

MIT License - feel free to use this template for personal and commercial projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⭐ Support

If you find this template helpful, please give it a star on GitHub!

---

**Built with ❤️ using SvelteKit, TypeScript, Tailwind CSS, and modern web technologies.**