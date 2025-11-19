# ShopX - E-Commerce Mobile App

A modern, feature-rich e-commerce mobile application built with Ionic React, TypeScript, and Capacitor. ShopX provides a smooth shopping experience with beautiful UI animations, dark mode support, advanced filtering, and seamless cart management.

## 📱 Project Overview

ShopX is a fully responsive e-commerce application that works seamlessly on web, iOS, and Android platforms. It features a clean, modern interface with intuitive navigation, product browsing, search functionality, and shopping cart management.

## ✨ Features

### Core Features
- **Hero Slider**: Auto-playing carousel showcasing featured products and promotions
- **Product Search**: Real-time product search with smooth animations
- **Advanced Filtering**: Filter products by price range, categories, rating, and sort options
- **Product Categories**: Browse products by category
- **Product Detail View**: Detailed product information with image zoom and interactive gestures
- **Shopping Cart**: Full cart management with add, remove, and quantity controls
- **Dark Mode**: System-aware dark mode with manual toggle
- **Bottom Navigation**: Easy access to Home, Categories, Cart, and Profile
- **Pull-to-Refresh**: Refresh product listings with a simple pull gesture
- **Infinite Scroll**: Load more products as you scroll
- **Loading States**: Skeleton loaders for better UX

### Interactive Features
- **Swipe-to-Add**: Swipe product cards right to quickly add to cart
- **Fly-to-Cart Animation**: Visual feedback when adding products to cart
- **Haptic Feedback**: Native haptic vibrations for better user interaction (mobile)
- **Smooth Transitions**: Custom page transitions and animations using Ionic Animation API
- **Toast Notifications**: User-friendly notifications for actions

## 🛠 Tech Stack

### Frontend Framework
- **React 19.0.0**: Modern React with hooks
- **TypeScript 5.9**: Type-safe development
- **Ionic React 8.5.0**: Cross-platform UI framework
- **React Router 5.3.4**: Client-side routing

### Build Tools
- **Vite 5.0**: Fast build tool and dev server
- **@vitejs/plugin-legacy**: Legacy browser support
- **Terser**: JavaScript minification

### Mobile Framework
- **Capacitor 7.4.4**: Native mobile runtime
  - `@capacitor/app`: App lifecycle management
  - `@capacitor/haptics`: Haptic feedback
  - `@capacitor/keyboard`: Keyboard handling
  - `@capacitor/status-bar`: Status bar customization

### UI & Animation
- **Ionicons 7.4.0**: Icon library
- **Swiper 12.0.3**: Touch slider for hero carousel
- **Framer Motion 12.23.24**: Advanced animations
- **react-loading-skeleton 3.5.0**: Skeleton loaders

### Testing
- **Cypress 13.5.0**: End-to-end testing
- **Vitest 0.34.6**: Unit testing framework
- **Testing Library**: React component testing utilities

### Development Tools
- **ESLint 9.20.1**: Code linting
- **TypeScript ESLint**: TypeScript-specific linting rules

## 📁 Project Structure

```
myApp/
├── public/                    # Static assets
│   ├── favicon.png
│   └── manifest.json
├── src/
│   ├── components/           # Reusable React components
│   │   ├── BottomBar.tsx    # Bottom navigation bar
│   │   ├── Categories.tsx   # Category selector
│   │   ├── FilterSheet.tsx  # Advanced filtering modal
│   │   ├── HeroSlider.tsx   # Hero carousel slider
│   │   ├── ProductCard.tsx  # Individual product card
│   │   ├── ProductList.tsx  # Product grid/list
│   │   ├── SearchBar.tsx    # Search input component
│   │   └── ToastMessage.tsx # Toast notifications
│   ├── context/             # React Context providers
│   │   └── CartContext.tsx  # Shopping cart state management
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Main home page
│   │   ├── ProductDetail.tsx # Product detail page
│   │   └── Cart.tsx         # Shopping cart page
│   ├── types/               # TypeScript type definitions
│   │   └── Product.ts       # Product interface
│   ├── theme/               # Theme and styling
│   │   └── variables.css    # CSS custom properties
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── global.css           # Global styles
├── cypress/                 # E2E tests
│   ├── e2e/
│   │   └── test.cy.ts
│   └── support/
├── capacitor.config.ts      # Capacitor configuration
├── ionic.config.json        # Ionic configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- For mobile development: Xcode (iOS) or Android Studio (Android)

### Install Dependencies

```bash
npm install
```

## 💻 Development

### Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run unit tests
npm run test.unit

# Run E2E tests
npm run test.e2e

# Lint code
npm run lint
```

## 🏗 Building for Production

### Web Build

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Mobile Build

#### iOS

```bash
npm run build
npx cap sync ios
npx cap open ios
```

#### Android

```bash
npm run build
npx cap sync android
npx cap open android
```

## 🧪 Testing

### Unit Tests

Unit tests are configured with Vitest and Testing Library:

```bash
npm run test.unit
```

### E2E Tests

E2E tests use Cypress:

```bash
npm run test.e2e
```

To run Cypress in interactive mode:

```bash
npx cypress open
```

## 📱 Mobile App (Capacitor)

This app can be built as a native mobile application using Capacitor.

### Configuration

Capacitor configuration is in `capacitor.config.ts`:
- **App ID**: `io.ionic.starter`
- **App Name**: `myApp`
- **Web Dir**: `dist`

### Native Features Used

- **Haptics**: Provides tactile feedback on button presses and interactions
- **Keyboard**: Handles keyboard appearance/disappearance
- **Status Bar**: Customizes status bar appearance
- **App**: Manages app lifecycle events

### Building Native Apps

1. Build the web app: `npm run build`
2. Sync with Capacitor: `npx cap sync`
3. Open in native IDE: `npx cap open ios` or `npx cap open android`
4. Build and run from Xcode/Android Studio

## 🎨 Key Components

### Home Page (`src/pages/Home.tsx`)
- Main landing page with hero slider
- Product search and filtering
- Category navigation
- Product grid with infinite scroll
- Dark mode toggle
- Pull-to-refresh functionality

### Product Detail (`src/pages/ProductDetail.tsx`)
- Full product information display
- Image zoom with pinch-to-stretch gesture
- Add to cart with fly animation
- Haptic feedback on interactions

### Cart (`src/pages/Cart.tsx`)
- Shopping cart management
- Quantity controls
- Remove individual items or all of a product
- Price calculations

### Cart Context (`src/context/CartContext.tsx`)
- Global cart state management
- Add/remove products
- Quantity management
- Persistent across navigation

## 🛣 Routes

The app uses React Router with the following routes:

- `/` - Redirects to `/home`
- `/home` - Home page with product listings
- `/product-detail` - Product detail page (requires product state)
- `/cart` - Shopping cart page

## 🎭 Styling & Theming

### Dark Mode
The app supports system-aware dark mode with manual toggle. Theme preference is stored in localStorage and persisted across sessions.

### CSS Architecture
- Global styles in `src/global.css`
- Component-specific styles (e.g., `Home.css`, `Cart.css`)
- Ionic theme variables in `src/theme/variables.css`
- CSS custom properties for theming

### Animations
- **Ionic Animation API**: Page transitions, element animations
- **Framer Motion**: Advanced component animations
- **Custom CSS**: Smooth transitions and transforms

## 🔧 Configuration Files

### `capacitor.config.ts`
Capacitor configuration for native app builds.

### `vite.config.ts`
Vite build configuration with React plugin and legacy browser support.

### `ionic.config.json`
Ionic framework configuration specifying React + Vite setup.

### `tsconfig.json`
TypeScript compiler configuration with strict type checking.

## 📦 Dependencies Highlights

### Production Dependencies
- `@ionic/react`: Core Ionic React components
- `react` & `react-dom`: React framework
- `react-router-dom`: Client-side routing
- `swiper`: Touch slider component
- `framer-motion`: Animation library
- `@capacitor/*`: Native mobile capabilities

### Development Dependencies
- `vite`: Build tool
- `typescript`: Type checking
- `cypress`: E2E testing
- `vitest`: Unit testing
- `eslint`: Code linting

## 🚧 Future Enhancements

Potential improvements and features:

- [ ] User authentication and profiles
- [ ] Backend API integration
- [ ] Payment gateway integration
- [ ] Order history and tracking
- [ ] Product reviews and ratings system
- [ ] Wishlist functionality
- [ ] Push notifications
- [ ] Offline mode with data caching
- [ ] Internationalization (i18n)
- [ ] Advanced analytics
- [ ] Product recommendations
- [ ] Social sharing features

## 📄 License

This project is private and proprietary.

## 👥 Contributing

This is a private project. For internal contributors, please follow the existing code style and ensure all tests pass before submitting changes.

## 📞 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ using Ionic React and Capacitor**

