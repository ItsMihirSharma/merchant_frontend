# Web3Pay Demo Merchant Store

A complete e-commerce demo website built with React, TypeScript, and Tailwind CSS, showcasing integration with a decentralized payment gateway via IPFS-hosted checkout widget.

## 🚀 Features

- ✅ Product catalog with filtering and search
- ✅ Shopping cart with localStorage persistence
- ✅ Checkout flow with IPFS widget integration
- ✅ Order management dashboard
- ✅ Real-time payment status tracking
- ✅ Responsive design (mobile-first)
- ✅ postMessage communication with payment widget

## 📦 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context API

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd merchant-website
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_MERCHANT_ID=mch_demo_12345
VITE_IPFS_CHECKOUT_URL=https://ipfs.io/ipfs/QmXXX/checkout.html
VITE_WEBHOOK_URL=http://localhost:3001/webhook/payments
VITE_API_BASE_URL=http://localhost:3001/api
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 4. Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation bar with cart icon
│   ├── ProductCard.tsx # Product display card
│   ├── CartItem.tsx    # Cart item component
│   └── OrderSummary.tsx # Order summary display
├── pages/              # Page components
│   ├── Products.tsx    # Product catalog page
│   ├── Cart.tsx        # Shopping cart page
│   ├── Checkout.tsx    # Checkout & payment page
│   ├── OrderStatus.tsx # Order tracking page
│   └── AdminDashboard.tsx # Order management
├── context/            # React Context providers
│   └── CartContext.tsx # Global cart state
├── utils/              # Utility functions
│   ├── storage.ts      # localStorage operations
│   ├── orderGenerator.ts # Order ID generation
│   └── paymentCommunication.ts # Payment window handler
├── data/               # Static data
│   └── products.ts     # Sample products
├── types/              # TypeScript interfaces
│   └── index.ts        # Type definitions
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## 🔄 Payment Flow

1. **Customer browses products** → Adds items to cart
2. **Proceeds to checkout** → Fills in customer information
3. **Clicks "Pay with Crypto"** → Opens IPFS widget in new tab
4. **Completes payment** → Widget sends result via postMessage
5. **Redirects to order status** → Shows payment confirmation
6. **Webhook received** → Order status updated in real-time

## 🔌 IPFS Widget Integration

The checkout page opens the payment widget using:

```typescript
import { openPaymentWindow } from './utils/paymentCommunication';

const result = await openPaymentWindow({
  orderId: 'ORD-20231223-12345',
  amount: 299.99,
  currency: 'USD',
  merchantId: 'mch_demo_12345',
  returnUrl: window.location.origin + '/order-status',
  items: cartItems
});

// Handle result
console.log('Payment successful:', result.txHash);
```

## 📱 Mobile Support

The application is fully responsive and supports:
- Mobile browsers (postMessage)
- WebView integration (custom URL schemes)
- Progressive Web App (PWA) ready

## 🧪 Testing

### Test Payment Flow

1. Add products to cart
2. Go to checkout
3. Fill in customer details
4. Click "Pay with Crypto"
5. Use the test button to simulate payment success

### Simulate Payment (for testing)

```javascript
import { simulatePaymentSuccess } from './utils/paymentCommunication';

// Simulate successful payment
simulatePaymentSuccess('ORD-20231223-12345');
```

## 🔐 Security Features

- ✅ Origin verification for postMessage
- ✅ Input validation on forms
- ✅ XSS protection (React default)
- ✅ HTTPS required for production
- ✅ Secure localStorage usage

## 📊 Order Management

Access the admin dashboard at `/admin/orders` to:
- View all orders
- Filter by status
- Search by order ID or customer
- Export to CSV
- View transaction details

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#6366f1',    // Your primary color
      secondary: '#8b5cf6',  // Your secondary color
    },
  },
}
```

### Add Products

Edit `src/data/products.ts` to add/modify products.

### Configure Webhook

Update `.env` with your webhook URL:
```
VITE_WEBHOOK_URL=https://your-domain.com/webhook/payments
```

## 🚀 Deployment

### Deploy to Vercel

```bash
npm run build
vercel deploy
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod
```

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_MERCHANT_ID` | Your merchant identifier | `mch_demo_12345` |
| `VITE_IPFS_CHECKOUT_URL` | IPFS checkout widget URL | `https://ipfs.io/ipfs/QmXXX/checkout.html` |
| `VITE_WEBHOOK_URL` | Webhook receiver endpoint | `http://localhost:3001/webhook/payments` |
| `VITE_API_BASE_URL` | API base URL | `http://localhost:3001/api` |

## 🐛 Troubleshooting

### Popup Blocked

If payment window doesn't open:
1. Allow popups for this site
2. Check browser console for errors
3. Ensure IPFS URL is accessible

### Cart Not Persisting

Clear localStorage and refresh:
```javascript
localStorage.clear();
location.reload();
```

### Payment Not Completing

Check browser console for postMessage errors and verify:
1. IPFS widget URL is correct
2. Origin verification is configured
3. Widget is sending correct message format

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [IPFS Documentation](https://docs.ipfs.tech)

## 📄 License

MIT License - feel free to use this demo for your projects!

## 🤝 Contributing

This is a demo project. Feel free to fork and customize for your needs!

---

Built with ❤️ using React + TypeScript + Tailwind CSS
