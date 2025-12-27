# AIVoice Dashboard - Voice AI Phone Calling Platform

A comprehensive SaaS dashboard for managing voice AI phone calling agents, monitoring calls, and analyzing performance data. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🔐 Authentication & User Management
- Multi-tenant registration with email verification
- OAuth/social login support (Google, Microsoft)
- Role-based access control (Super Admin, Client Admin, Client User)
- Two-factor authentication and password recovery
- Account security best practices

### 👥 Client Dashboard
- **Home/Overview**: Quick stats, call analytics, agent performance
- **Agent Management**: Create, configure, and monitor AI agents
- **Call Logs & Analytics**: Detailed call history with filtering and exports
- **Campaign Builder**: Visual workflow designer with drag-drop interface
- **Team Management**: User roles and permissions
- **Billing & Subscriptions**: Plan management and usage tracking

### 🛠 Super Admin Dashboard
- **Global Overview**: Cross-tenant analytics and system health
- **Tenant Management**: Client onboarding, subscription management
- **Agent Oversight**: Global agent templates and AI model updates
- **System Health**: Infrastructure monitoring and alerts
- **Audit Logs**: Complete activity tracking and compliance

### 🎨 UI/UX Features
- Modern, responsive design with dark/light mode support
- Accessibility-compliant (AA+ standards)
- Mobile-first responsive layout
- Customizable branding per tenant
- Real-time notifications and alerts
- Advanced data visualization with charts

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Headless UI, Heroicons
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation
- **State Management**: React Context API
- **Authentication**: JWT-based with OAuth support

## Project Structure

```
aivoice-dash/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── auth/               # Authentication pages
│   │   ├── dashboard/          # Main dashboard
│   │   ├── agents/             # Agent management
│   │   ├── calls/              # Call logs and analytics
│   │   ├── campaigns/          # Campaign builder
│   │   ├── admin/              # Super admin pages
│   │   └── layout.tsx          # Root layout
│   ├── components/             # React components
│   │   ├── auth/               # Authentication forms
│   │   ├── dashboard/          # Dashboard widgets
│   │   ├── layout/             # Layout components
│   │   ├── ui/                 # Reusable UI components
│   │   ├── charts/             # Data visualization
│   │   ├── tables/             # Data tables
│   │   ├── modals/             # Modal dialogs
│   │   └── cards/              # Card components
│   ├── contexts/               # React Context providers
│   │   ├── AuthContext.tsx     # Authentication state
│   │   ├── ThemeContext.tsx    # Theme management
│   │   └── NotificationContext.tsx # Notifications
│   ├── types/                  # TypeScript type definitions
│   ├── utils/                  # Utility functions
│   └── styles/                 # Global styles
├── public/                     # Static assets
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── next.config.js             # Next.js configuration
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aivoice-dash
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with the following variables:
   ```env
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   
   # Database
   DATABASE_URL=your-database-url
   
   # OAuth providers
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   MICROSOFT_CLIENT_ID=your-microsoft-client-id
   MICROSOFT_CLIENT_SECRET=your-microsoft-client-secret
   
   # Email service
   EMAIL_SERVER=your-email-server
   EMAIL_FROM=your-email-address
   
   # AI API keys
   OPENAI_API_KEY=your-openai-key
   ANTHROPIC_API_KEY=your-anthropic-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### For Clients
1. Sign up for a new account or sign in
2. Complete the onboarding process
3. Create and configure AI agents
4. Set up campaigns and workflows
5. Monitor call performance and analytics

### For Super Admins
1. Access the admin dashboard at `/admin`
2. Manage tenant accounts and subscriptions
3. Monitor system health and performance
4. Configure global settings and templates

## Development

### Adding New Components
```bash
# Create a new component
touch src/components/ui/NewComponent.tsx
```

### Running Tests
```bash
npm run test
```

### Building for Production
```bash
npm run build
npm start
```

### Linting and Formatting
```bash
npm run lint
npm run type-check
```

## API Structure

The application uses a RESTful API structure:

- `GET /api/auth/*` - Authentication endpoints
- `GET /api/dashboard/*` - Dashboard data
- `GET /api/agents` - Agent management
- `GET /api/calls` - Call logs and analytics
- `GET /api/campaigns` - Campaign management
- `GET /api/admin/*` - Super admin endpoints

## Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Docker
```bash
docker build -t aivoice-dash .
docker run -p 3000:3000 aivoice-dash
```

## Security Features

- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Data isolation between tenants
- Input validation and sanitization
- Rate limiting and DDoS protection
- Encrypted data storage
- Audit logging for compliance

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: support@aivoice.com
- Documentation: [docs.aivoice.com](https://docs.aivoice.com)
- Issues: [GitHub Issues](https://github.com/your-org/aivoice-dash/issues)

## Roadmap

### Upcoming Features
- Advanced AI model fine-tuning
- Real-time collaboration tools
- Mobile application
- Advanced analytics and reporting
- Integration marketplace
- White-label solutions

### Version History
- **v1.0.0** - Initial release with core features
- **v1.1.0** - Campaign builder and workflow designer
- **v1.2.0** - Advanced analytics and reporting
- **v2.0.0** - Multi-language support and global expansion