<<<<<<< HEAD
# AI Procurement System

A modern React-based web application for intelligent vendor discovery and reverse auctions powered by AI agents.

## Features

- 🔐 **Login Page** - Secure authentication with validation
- ⏳ **Splash Spinner** - Beautiful loading animation on initial load
- 📊 **Dashboard** - Real-time overview of procurement metrics and agent status
- 📝 **Procurement Requests** - Create and manage procurement requests
- 🏭 **Vendor Management** - Discover and filter vendors by category
- 💬 **WhatsApp Integration** - Send messages to multiple vendors
- 🔥 **Live Auction** - Real-time reverse auction with countdown timer
- 📈 **Analytics** - Comprehensive reporting and metrics visualization
- 🎨 **Enhanced UI** - Modern, responsive design with dark mode support

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS Variables
- **Charts**: Chart.js
- **Package Manager**: npm/pnpm

## Project Structure

```
ai-procurement-system/
├── src/
│   ├── components/
│   │   ├── Spinner.jsx       # Loading animation component
│   │   ├── Login.jsx         # Authentication page
│   │   ├── Header.jsx        # App header and navigation
│   │   ├── Dashboard.jsx     # Main dashboard
│   │   ├── Procurement.jsx   # Procurement request form
│   │   ├── Vendors.jsx       # Vendor management
│   │   ├── WhatsApp.jsx      # WhatsApp messaging
│   │   ├── Auction.jsx       # Live auction interface
│   │   ├── Analytics.jsx     # Analytics and reports
│   │   └── Toast.jsx         # Notification component
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # React entry point
│   └── styles.css           # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
└── README.md               # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ or later
- npm or pnpm package manager

### Installation

1. **Navigate to the project directory:**

   ```powershell
   cd "c:\Users\91882\Downloads\ai-procurement-system"
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```
   or with pnpm:
   ```powershell
   pnpm install
   ```

### Running the Development Server

Start the development server with hot module replacement (HMR):

```powershell
npm run dev
```

The application will open automatically in your default browser at `http://localhost:5173`

### Building for Production

Create an optimized production build:

```powershell
npm run build
```

Output files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```powershell
npm run preview
```

## Usage

### Login

1. Open the application
2. You'll see the splash screen (2 seconds) followed by the login page
3. Enter any email and password to login (demo mode accepts anything)
4. Click "Sign In" to access the dashboard

### Navigation

Use the top navigation bar to switch between different sections:

- **Dashboard**: System overview and metrics
- **New Request**: Create procurement requests
- **Vendors**: Discover and manage vendors
- **WhatsApp**: Send messages to vendors
- **Live Auction**: Monitor reverse auctions
- **Analytics**: View reports and analytics

### Creating a Procurement Request

1. Navigate to "New Request" tab
2. Fill in all required fields:
   - Product/Service Name
   - Category
   - Quantity
   - Budget Range
   - Deadline
3. Optionally add Specifications
4. Click "Launch AI Vendor Discovery"

### Managing Vendors

1. Go to "Vendors" tab
2. Use the search box to find vendors
3. Filter by category using the dropdown
4. Click "Auto-Discover Vendors" to simulate finding new vendors
5. Select vendors to include in your procurement

### Sending Messages

1. Navigate to "WhatsApp" tab
2. Select vendors from the checklist
3. Choose a message template
4. Edit the message content if needed
5. Click "Send WhatsApp Messages"

### Monitoring Auctions

1. Go to "Live Auction" tab
2. View the current leader and their bid
3. Watch the live bid history update
4. Monitor participating vendors and their status
5. Countdown timer shows time remaining

### Analytics & Reports

1. Navigate to "Analytics" tab
2. View savings trends and vendor distribution
3. Check success metrics
4. Export various reports (demo feature)

## Customization

### Theme Colors

Edit `src/styles.css` to customize colors. All colors use CSS variables defined at the top of the file:

```css
--color-primary: var(--color-teal-500);
--color-success: var(--color-teal-500);
--color-error: var(--color-red-500);
```

### Adding New Components

1. Create a new file in `src/components/`
2. Export a React functional component
3. Import and use in `src/App.jsx`

### Styling Components

Components use BEM (Block Element Modifier) CSS naming convention. Example:

```css
.component-name {
}
.component-name__element {
}
.component-name__element--modifier {
}
```

## API Integration

Currently, the application uses mock data. To integrate with a real backend:

1. Replace mock data in components with API calls
2. Use `fetch` or `axios` for HTTP requests
3. Handle loading and error states
4. Update state management if needed

Example API integration pattern:

```javascript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);

useEffect(() => {
  setLoading(true);
  fetch("/api/endpoint")
    .then((res) => res.json())
    .then((data) => setData(data))
    .finally(() => setLoading(false));
}, []);
```

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Use React DevTools for component profiling
- Lazy load components for routes if using React Router
- Optimize images and assets
- Use production build for performance testing

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. Check the console output for the actual URL.

### Hot Module Replacement (HMR) Not Working

Clear browser cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Build Errors

```powershell
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run build
```

## Contributing

Feel free to extend this application with:

- Real API integration
- Authentication system
- User profiles
- Export PDF functionality
- Mobile app using React Native

## License

MIT

## Support

For issues or questions, refer to the original project files:

- `app.js` - Original JavaScript logic
- `procurement_system_analysis.json` - System architecture details
- `style.css` - Original styling (now migrated to `src/styles.css`)

## Next Steps

1. Integrate with backend API
2. Add real authentication
3. Implement WebSocket for live updates
4. Add PDF export for reports
5. Setup CI/CD pipeline
6. Deploy to cloud platform (AWS, Vercel, Netlify, etc.)

---

**Version**: 1.0.0  
**Last Updated**: November 15, 2025
=======
# reverse_biddingAI
>>>>>>> 938ce1e152dd3b172da8ad231fa7d09b1ab23788
