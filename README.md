# GreenLeaf Tea Factory Management System - Frontend

A comprehensive web application for managing tea factory operations, from supplier management to quality assessment. Built with React.js, Tailwind CSS, and Firebase for real-time data management and authentication.

---

## 🚀 Features

### User Management & Authentication
- Multi-role authentication system (Owner, Factory Manager, Inventory Manager, Payment Manager, Transport Manager, Fertilizer Manager, Supplier, Driver)
- Firebase authentication with email/password
- Role-based access control and protected routes
- User profile management with avatar support

### Dashboard & Analytics
- **Owner Dashboard**: Comprehensive overview of all operations, manager performance, and financial analytics
- **Factory Manager Dashboard**: Supplier management, driver assignments, inventory tracking, and fertilizer control
- **Inventory Manager Dashboard**: Real-time leaf weight tracking, bag weight management, and processing history
- **Payment Manager Dashboard**: Automated payment processing, advance management, loan tracking, and tea rate calculations
- **Transport Manager Dashboard**: Driver management, route planning, and vehicle tracking
- **Fertilizer Manager Dashboard**: Stock management, distribution tracking, and request handling
- **Supplier Dashboard**: Tea supply submission, payment history, and quality feedback
- **Driver Dashboard**: Route assignments, delivery tracking, and schedule management

### Core Functionalities
- **Tea Quality Assessment**: Advanced quality grading system with chemical composition analysis
  - 7 tea flavor types (Black Tea, Green Tea, Oolong, White Tea, Matcha, Chai Spice, Earl Grey)
  - 8 quality parameters evaluation (Particle Size, Moisture, Color, Aroma, Taste, Solubility, Caffeine, Fineness)
  - Automated grading (A+ to D) and dynamic pricing
  - Market comparison and recommendations

- **Tea Disease Detection**: AI-powered disease identification system for tea leaves

- **Supply Chain Management**: 
  - Tea leaf collection and weight tracking
  - Automated payment calculations based on quality grades
  - Advance payment and loan management
  - Tea rate management with historical tracking

- **Inventory Management**:
  - Real-time leaf weight recording
  - Bag weight tracking for production
  - Historical data analysis with charts
  - Stock level monitoring

- **Transport & Logistics**:
  - Driver assignment and route optimization
  - Vehicle tracking and maintenance
  - Delivery scheduling and confirmation

- **Fertilizer Management**:
  - Stock inventory and usage tracking
  - Distribution to suppliers
  - Request management system

- **Reporting & Analytics**:
  - Interactive charts (Tea Supply Chart, Advance Chart)
  - Custom date range reports
  - PDF export functionality
  - Performance metrics and KPIs

### User Interface Features
- Responsive design for desktop, tablet, and mobile
- Modern, clean interface with consistent green theme
- Real-time notifications with dropdown system
- Built-in calculator for quick calculations
- Profile management with dropdown menu
- Sidebar navigation with role-based menu items
- Pagination controls for data tables
- Search and filter capabilities

---

## 🛠️ Technology Stack

### Frontend Framework & Libraries
- **React.js 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

### Backend & Database
- **Firebase** - Authentication and real-time database
- **Axios** - HTTP client for API requests

### Additional Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **React Context API** - State management

---

## 📦 Project Structure

```
tea-factory-frontend-web-dev/
├── public/
│   └── assets/              # Static assets (images, icons)
├── src/
│   ├── api/                 # API service modules
│   │   ├── auth.js
│   │   ├── driver.js
│   │   ├── factoryManager.js
│   │   ├── factoryManagerDashboard.js
│   │   ├── fertilizerManager.js
│   │   ├── inventory.js
│   │   ├── loan.js
│   │   ├── manager.js
│   │   ├── owner.js
│   │   ├── paymentManager.js
│   │   ├── supplier.js
│   │   ├── transportManager.js
│   │   ├── user.js
│   │   └── inventoryManager/
│   │       ├── bagWeight.js
│   │       ├── history.js
│   │       └── leafWeight.js
│   │
│   ├── assets/              # Images and media files
│   │
│   ├── components/          # Reusable UI components
│   │   ├── Auth.jsx
│   │   ├── Navbar.jsx
│   │   ├── SignupForm.jsx
│   │   ├── landingNew.jsx
│   │   ├── Announcement/
│   │   │   └── Announcement.jsx
│   │   ├── charts/
│   │   │   ├── AdvanceChart.jsx
│   │   │   └── TeaSupplyChart.jsx
│   │   └── ui/
│   │       ├── CalendarPanel.jsx
│   │       ├── ForgotPassword.jsx
│   │       ├── Navbar.jsx
│   │       ├── NotificationBell.jsx
│   │       ├── NotificationBox.jsx
│   │       ├── NotificationDropdown.jsx
│   │       ├── PaginationControls.jsx
│   │       ├── Profile.jsx
│   │       ├── ProfileDropdown.jsx
│   │       ├── Sidebar.jsx
│   │       ├── Sidebar.css
│   │       └── UserAvatar.jsx
│   │
│   ├── contexts/            # React Context providers
│   │   └── AuthContext.jsx
│   │
│   ├── layouts/             # Layout components
│   │   ├── Layout.jsx
│   │   └── InventoryManagerLayout.jsx
│   │
│   ├── pages/               # Page components by role
│   │   ├── ProfilePage.jsx
│   │   ├── TeaDiseaseDetection.jsx
│   │   ├── TeaQuality.jsx
│   │   ├── auth/
│   │   │   └── login.jsx
│   │   ├── driver/
│   │   │   └── Dashboard.jsx
│   │   ├── FactoryManager/
│   │   │   ├── dashboard.jsx
│   │   │   ├── Drivers/
│   │   │   ├── Fertilizers/
│   │   │   ├── Inventory/
│   │   │   ├── Routes/
│   │   │   └── Suppliers/
│   │   ├── FertilizerManager/
│   │   │   ├── dashboard.jsx
│   │   │   ├── driverRoute.jsx
│   │   │   ├── weight.jsx
│   │   │   ├── History/
│   │   │   ├── Report/
│   │   │   ├── Request/
│   │   │   └── Stock/
│   │   ├── InventoryManager/
│   │   │   ├── dashboard.jsx
│   │   │   ├── BagWeight/
│   │   │   ├── History/
│   │   │   └── LeafWeight/
│   │   ├── Owner/
│   │   │   ├── dashboard.jsx
│   │   │   ├── Annoucement/
│   │   │   ├── Announcement/
│   │   │   ├── Employers/
│   │   │   ├── FertilizerCompany/
│   │   │   ├── ManagerView/
│   │   │   ├── Payments/
│   │   │   ├── Rates/
│   │   │   ├── Reports/
│   │   │   ├── Suppliers/
│   │   │   └── TeaRate/
│   │   ├── PaymentManager/
│   │   │   ├── dashboard.jsx
│   │   │   ├── Advance/
│   │   │   ├── Loans/
│   │   │   ├── PaymentProceed/
│   │   │   ├── Payments/
│   │   │   ├── ProceedPayment/
│   │   │   └── TeaRate/
│   │   ├── supplier/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Supply.jsx
│   │   └── TransportManager/
│   │       ├── dashboard.jsx
│   │       └── Drivers/
│   │
│   ├── router/              # Route configurations
│   │   ├── AppRouter.jsx
│   │   ├── FactoryManagerRoutes.jsx
│   │   ├── FertilizerManagerRoutes.jsx
│   │   ├── InventoryManagerRoutes.jsx
│   │   ├── OwnerRoutes.jsx
│   │   ├── PaymentManagerRoutes.jsx
│   │   └── TransportManagerRoutes.jsx
│   │
│   ├── utils/               # Utility functions
│   │   └── firebaseStorage.js
│   │
│   ├── App.jsx              # Main application component
│   ├── firebase.js          # Firebase configuration
│   ├── index.css            # Global styles
│   └── main.jsx             # Application entry point
│
├── .gitignore
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML template
├── jsconfig.json            # JavaScript configuration
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Firebase account for backend services

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/tea-factory-frontend-web-dev.git
cd tea-factory-frontend-web-dev
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Create a Realtime Database or Firestore
   - Copy your Firebase configuration
   - Update `src/firebase.js` with your credentials

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 🎯 User Roles & Access

### Owner
- Full system access and oversight
- Manager performance monitoring
- Financial reports and analytics
- System-wide announcements
- Tea rate management

### Factory Manager
- Supplier management
- Driver assignments
- Inventory oversight
- Fertilizer tracking
- Route management

### Inventory Manager
- Leaf weight recording
- Bag weight tracking
- Production monitoring
- Historical data analysis

### Payment Manager
- Payment processing
- Advance management
- Loan tracking
- Tea rate calculations
- Financial reports

### Transport Manager
- Driver management
- Vehicle tracking
- Route planning
- Delivery scheduling

### Fertilizer Manager
- Stock management
- Distribution tracking
- Request handling
- Usage monitoring

### Supplier
- Tea supply submission
- Payment history
- Quality feedback
- Delivery schedules

### Driver
- Route assignments
- Delivery tracking
- Schedule management
- Status updates

---

## 🔑 Key Features Explained

### Tea Quality Assessment System
The system evaluates tea powder across 8 parameters:
1. **Particle Size** (mesh)
2. **Moisture Content** (%)
3. **Color Value** (L* value)
4. **Aroma Power** (0-10 scale)
5. **Taste Strength** (0-10 scale)
6. **Solubility** (%)
7. **Caffeine Content** (%)
8. **Powder Fineness** (%)

Each parameter is weighted and scored against industry standards. The system calculates:
- Overall quality score (0-100%)
- Quality grade (A+, A, A-, B+, B, B-, C, D)
- Base price adjustment multiplier
- Market-competitive pricing
- Total batch value

### Payment Calculation
Payments are automatically calculated based on:
- Tea leaf weight supplied
- Quality grade assigned
- Current tea rate (Rs/kg)
- Advance payments deducted
- Active loans considered

---

## 🎨 Design System

### Color Palette
- **Primary Green**: #165E52
- **Success Green**: #10B981
- **Info Blue**: #3B82F6
- **Warning Orange**: #F59E0B
- **Background Gray**: #F9FAFB

### Typography
- Font Family: Inter, system-ui, sans-serif
- Headings: Bold weights (600-700)
- Body: Regular weight (400)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style Guidelines
- Use functional components with hooks
- Follow ESLint configuration
- Use Tailwind CSS utility classes
- Keep components modular and reusable
- Write clear comments for complex logic

---

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

---

## 🐛 Known Issues & Limitations

- Mobile responsiveness optimized for tablet and above
- Real-time updates require active Firebase connection
- Large data sets may require pagination optimization

---

## 🚀 Future Enhancements

- [ ] Mobile app integration
- [ ] Advanced analytics dashboard
- [ ] Export functionality for all reports
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Email notification system
- [ ] SMS alerts for critical events
- [ ] Automated backup system

---

## 📄 License

This project is part of an academic project and is intended for educational purposes.

---

## 👥 Team

3rd Year Project - Group 14

---

## 📞 Support

For issues, questions, or contributions, please open an issue in the GitHub repository.

---

© 2025 GreenLeaf Tea Factory Management System. All rights reserved.
