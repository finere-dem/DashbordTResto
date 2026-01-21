# Restaurant POS System

A modern, full-featured Point of Sale (POS) system built with Next.js 15, TypeScript, and Tailwind CSS. This is a complete frontend-only application designed for in-restaurant food sales with a clean, production-ready UI.

## Features

### Core Functionality
- **Mock Authentication System** with role-based access (Cashier & Manager)
- **Main POS Interface** with two-panel layout (products + cart)
- **Cart Management** with add/remove items, quantity control, and checkout
- **Order Management** with pending, paid, and cancelled status tracking
- **Product Management** (Manager only) - Create, edit, delete products
- **Category Management** (Manager only) - Organize products by categories
- **Dashboard** with sales analytics and charts
- **Settings** with configurable tax rates and preferences

### Advanced Features
- **External Order Simulator** - Simulates incoming orders from delivery platforms (like Uber Eats)
- **Dark/Light Mode** toggle
- **Real-time Updates** with localStorage persistence
- **Touch-Friendly UI** optimized for tablets and touchscreens
- **Sound Notifications** for new orders
- **Responsive Design** for all screen sizes

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Theming**: next-themes
- **State Management**: React Context API
- **Storage**: localStorage

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Default Login Credentials

### Manager Account
- Email: `manager@pos.com`
- Password: `password`
- Access: Full system access including products, categories, dashboard

### Cashier Account
- Email: `cashier@pos.com`
- Password: `password`
- Access: POS and orders only

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── categories/          # Category management
│   ├── dashboard/           # Analytics dashboard
│   ├── login/               # Authentication
│   ├── orders/              # Order management
│   ├── pos/                 # Main POS interface
│   ├── products/            # Product management
│   ├── settings/            # System settings
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home redirect
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── CartPanel.tsx
│   ├── CategoryForm.tsx
│   ├── CategoryTabs.tsx
│   ├── DashboardLayout.tsx
│   ├── ExternalOrderSimulator.tsx
│   ├── OrderCard.tsx
│   ├── PaymentModal.tsx
│   ├── ProductCard.tsx
│   ├── ProductForm.tsx
│   ├── Providers.tsx
│   └── Sidebar.tsx
├── contexts/                # React Context providers
│   ├── AuthContext.tsx
│   ├── CartContext.tsx
│   ├── OrderContext.tsx
│   ├── ProductContext.tsx
│   └── SettingsContext.tsx
├── lib/                     # Utilities
│   ├── localStorage.ts
│   ├── mockData.ts
│   └── utils.ts
└── types/                   # TypeScript definitions
    └── index.ts
```

## Key Features Explained

### POS Interface
The main point of sale interface features:
- Left panel: Product grid with category filters and search
- Right panel: Current order cart with live calculations
- Touch-optimized product cards with images
- Quick add-to-cart functionality

### Order Management
- View orders by status (All, Pending, Paid, Cancelled)
- Update order status with one click
- Detailed order information with item breakdown
- Payment method tracking

### Dashboard Analytics
- Today's revenue and order count
- Total revenue and order statistics
- Top-selling products chart
- Revenue by category pie chart
- Recent orders list

### Product Management
- Create and edit products with:
  - Name, description, price
  - Category assignment
  - Stock tracking
  - Image URL
  - Availability toggle
- Delete products with confirmation
- Search functionality

### Category Management
- Create categories with:
  - Custom name
  - Emoji icon selection
  - Color theming
- Edit and delete categories
- Prevents deletion if products exist

### External Order Simulator
- Simulates orders from delivery platforms
- Random order generation every 30 seconds (configurable)
- Sound notification support
- Can be enabled/disabled in settings

### Settings
- Store information configuration
- Tax rate adjustment
- External orders toggle
- Sound notifications toggle
- Data reset option

## Data Persistence

All data is stored in localStorage with the following keys:
- `pos_user` - Current authenticated user
- `pos_products` - Product inventory
- `pos_categories` - Product categories
- `pos_orders` - Order history
- `pos_settings` - System settings

## Sample Data

The application comes pre-loaded with:
- 15 food products across 5 categories
- 10 sample orders with various statuses
- Realistic pricing and stock levels
- High-quality food images from Pexels

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle sizes
- Static generation where possible
- Lazy loading of components
- Efficient re-rendering with React Context

## Future Enhancements

Potential features for future versions:
- Receipt printing
- Barcode scanning
- Kitchen display system
- Multi-location support
- Advanced reporting
- Inventory alerts
- Customer management
- Loyalty programs

## License

MIT

## Credits

- Images: [Pexels](https://pexels.com)
- UI Components: [shadcn/ui](https://ui.shadcn.com)
- Icons: [Lucide](https://lucide.dev)

---

Built with ❤️ using Next.js and TypeScript
