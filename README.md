# 🌤️ Weather App

A modern, responsive weather application built with Angular 17 that provides real-time weather information, forecasts, and an integrated e-commerce shop.

## 🎯 Features

- **User Authentication** - Sign up and login with email/password
- **Weather Dashboard** - View current weather conditions for any city
- **5-Day Forecast** - Extended weather predictions with hourly details
- **Product Shop** - Browse and filter products from FakeStore API
- **Settings** - Customize temperature units (°C/°F), theme, and preferences
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Purple & White Theme** - Beautiful modern UI with smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Angular CLI 17

### Installation

```bash
# Clone the repository
cd weather-app

# Install dependencies
npm install

# Start the development server
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The app will automatically reload when you modify any files.

## 📁 Project Structure

```
src/app/
├── auth/              # Login & Signup components
├── components/        # Reusable UI components
│   ├── header/       # Navigation header
│   ├── footer/       # Page footer
│   ├── forecast/     # Weather forecast display
│   ├── products/     # E-commerce product catalog
│   └── settings/     # User preferences
├── guards/           # Auth route protection
├── services/         # API & state management
├── weather/          # Weather dashboard component
└── app.routes.ts     # Route definitions
```

## 🔐 Authentication

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `password123`

Users must sign up before logging in. Credentials are stored in browser localStorage.

## 🌍 APIs Used

1. **OpenWeatherMap API** - Current weather and 5-day forecast
2. **FakeStore API** - Product catalog and categories

## 🛠️ Available Commands

### Development
```bash
ng serve              # Start dev server (http://localhost:4200)
ng serve --open       # Start and open browser automatically
```

### Build
```bash
ng build              # Build for production (output in dist/)
```

### Testing
```bash
ng test               # Run unit tests with Karma
ng e2e                # Run end-to-end tests
```

### Code Generation
```bash
ng generate component component-name
ng generate service service-name
ng generate guard guard-name
```

## 🎨 Customization

### Theme Colors
Edit the CSS in components to change colors:
- Primary Purple: `#7c3aed`
- Dark Purple: `#6d28d9`
- Light Purple: `#f0e6ff`

### Adding New Routes
1. Create component: `ng generate component feature-name`
2. Add route in `app.routes.ts`
3. Add navigation link in `header.component.ts`

## 📱 Pages

| Page | Path | Description |
|------|------|-------------|
| Login | `/login` | User authentication |
| Signup | `/signup` | New user registration |
| Dashboard | `/dashboard` | Current weather & city search |
| Forecast | `/forecast` | 5-day extended forecast |
| Shop | `/shop` | Product catalog with filters |
| Settings | `/settings` | User preferences |

## 🔒 Security Notes

- Passwords are currently stored in localStorage (use backend authentication in production)
- Mock JWT tokens for demo purposes
- Always use HTTPS in production
- Implement proper backend authentication before deploying

## 📚 Technologies

- **Framework:** Angular 17.3 with standalone components
- **State Management:** Angular Signals
- **Styling:** CSS with responsive design
- **HTTP:** Angular HttpClient with interceptors
- **Forms:** Reactive Forms with validation
- **Routing:** Angular Router with guards

## 🐛 Troubleshooting

**App won't start:**
```bash
rm -rf node_modules
npm install
ng serve
```

**Port 4200 in use:**
```bash
ng serve --port 4300
```

**Build fails:**
```bash
npm install --legacy-peer-deps
ng build
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📞 Support

For issues or questions, please create a GitHub issue or contact the developer.

---

**Happy Weather Tracking!** 🌈⛅

