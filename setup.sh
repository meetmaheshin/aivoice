#!/bin/bash

# AIVoice Dashboard Setup Script
# This script sets up the development environment for the Voice AI platform

echo "🚀 Setting up AIVoice Dashboard..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install additional required packages
echo "📦 Installing additional packages..."
npm install @tailwindcss/forms clsx tailwind-merge

# Create environment file
if [ ! -f .env.local ]; then
    echo "🔧 Creating environment file..."
    cat > .env.local << EOL
# Authentication
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Database (Replace with your database URL)
DATABASE_URL=postgresql://username:password@localhost:5432/aivoice

# OAuth Providers (Optional - Replace with your credentials)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
MICROSOFT_CLIENT_ID=your-microsoft-client-id
MICROSOFT_CLIENT_SECRET=your-microsoft-client-secret

# Email Service (Replace with your email service credentials)
EMAIL_SERVER=smtp://username:password@smtp.example.com:587
EMAIL_FROM=noreply@yourdomain.com

# AI API Keys (Replace with your API keys)
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key

# Optional: Monitoring and Analytics
SENTRY_DSN=your-sentry-dsn
GOOGLE_ANALYTICS_ID=your-ga-id
EOL
    echo "✅ Environment file created at .env.local"
    echo "⚠️  Please update the environment variables with your actual values"
else
    echo "✅ Environment file already exists"
fi

# Create additional required directories
echo "📁 Creating directory structure..."
mkdir -p src/components/{tables,modals,charts,cards}
mkdir -p src/app/{calls,campaigns,billing,team,integrations,admin}
mkdir -p public/{images,icons}

# Generate some placeholder files to avoid import errors
echo "📄 Creating placeholder components..."

# Create placeholder table components
cat > src/components/tables/AgentTable.tsx << 'EOL'
export default function AgentTable({ agents, isLoading, onEdit, onDelete }: any) {
  return <div>Agent Table - To be implemented</div>;
}
EOL

cat > src/components/tables/RecentCallsTable.tsx << 'EOL'
export default function RecentCallsTable({ calls }: any) {
  return <div>Recent Calls Table - To be implemented</div>;
}
EOL

cat > src/components/tables/TenantTable.tsx << 'EOL'
export default function TenantTable({ tenants, isLoading }: any) {
  return <div>Tenant Table - To be implemented</div>;
}
EOL

# Create placeholder modal components
cat > src/components/modals/AgentModal.tsx << 'EOL'
export default function AgentModal({ isOpen, onClose, agent, onSave }: any) {
  return isOpen ? <div>Agent Modal - To be implemented</div> : null;
}
EOL

# Create placeholder chart components
cat > src/components/charts/CallsChart.tsx << 'EOL'
export default function CallsChart({ data }: any) {
  return <div>Calls Chart - To be implemented</div>;
}
EOL

cat > src/components/charts/SentimentChart.tsx << 'EOL'
export default function SentimentChart({ data }: any) {
  return <div>Sentiment Chart - To be implemented</div>;
}
EOL

cat > src/components/charts/SystemHealthChart.tsx << 'EOL'
export default function SystemHealthChart({ data }: any) {
  return <div>System Health Chart - To be implemented</div>;
}
EOL

cat > src/components/charts/RevenueChart.tsx << 'EOL'
export default function RevenueChart({ data }: any) {
  return <div>Revenue Chart - To be implemented</div>;
}
EOL

# Create placeholder card components
cat > src/components/cards/AgentStatusCard.tsx << 'EOL'
export default function AgentStatusCard({ agent }: any) {
  return <div>Agent Status Card - To be implemented</div>;
}
EOL

echo "✅ Placeholder components created"

# Type check
echo "🔍 Running type check..."
npm run type-check

# Build the project to ensure everything works
echo "🏗️ Building project..."
npm run build

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update environment variables in .env.local"
echo "2. Set up your database and run migrations"
echo "3. Configure OAuth providers (optional)"
echo "4. Start the development server: npm run dev"
echo ""
echo "🔗 Useful commands:"
echo "  npm run dev          - Start development server"
echo "  npm run build        - Build for production"
echo "  npm run lint         - Run linter"
echo "  npm run type-check   - Check TypeScript types"
echo ""
echo "📚 Documentation: See README.md for detailed information"
echo "🐛 Issues: Report bugs at https://github.com/your-org/aivoice-dash/issues"