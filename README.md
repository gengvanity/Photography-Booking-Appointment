# Photography Booking Website

A modern, responsive photography booking website built with React.js and Vite. Features a beautiful brown, gold, and white color scheme.

## Features

- **Landing Page**: Eye-catching hero section with service highlights
- **About Us**: Company story, values, team members, and statistics
- **Contact Us**: Contact form and business information
- **Book Now**: Comprehensive appointment booking form with service selection
- **Responsive Design**: Fully responsive across all devices
- **Modern UI**: Clean, professional design with smooth animations

## Tech Stack

- **React 18.2.0**: Frontend framework
- **Vite 5.0.8**: Build tool and dev server
- **React Router DOM 6.20.0**: Client-side routing
- **Lucide React 0.294.0**: Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Photography Booking Website"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
Photography Booking Website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── BookNow.jsx
│   │   └── BookNow.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Color Scheme

- **Brown Dark**: #3E2723
- **Brown Medium**: #5D4037
- **Brown Light**: #8D6E63
- **Gold**: #D4AF37
- **Gold Light**: #F4E5C2
- **White**: #FFFFFF
- **Cream**: #FAF8F3

## Features by Page

### Home Page
- Hero section with call-to-action
- Services grid showcasing photography types
- Why choose us section with features
- Call-to-action section

### About Us
- Company story and mission
- Core values showcase
- Team member profiles
- Statistics and achievements

### Contact Us
- Contact information with icons
- Contact form for inquiries
- Business hours
- Map placeholder

### Book Now
- Comprehensive booking form
- Service type selection
- Date and time picker
- Success confirmation page
- Service pricing sidebar

## Customization

To customize the website:

1. **Colors**: Edit CSS variables in `src/index.css`
2. **Content**: Update text in respective page components
3. **Services**: Modify service offerings in `Home.jsx` and `BookNow.jsx`
4. **Contact Info**: Update contact details in `Footer.jsx` and `Contact.jsx`

## Future Enhancements

- Backend integration for form submissions
- Email notifications
- Payment integration
- Photo gallery
- Client testimonials
- Blog section
- Admin dashboard

## License

This project is open source and available for personal and commercial use.

## Support

For support or questions, please contact info@capturemoments.com
