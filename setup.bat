@echo off
REM AIVoice Dashboard Setup Script for Windows
REM This script sets up the development environment for the Voice AI platform

echo 🚀 Setting up AIVoice Dashboard...

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js detected

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Install additional required packages
echo 📦 Installing additional packages...
call npm install @tailwindcss/forms clsx tailwind-merge

REM Create environment file
if not exist .env.local (
    echo 🔧 Creating environment file...
    (
        echo # Authentication
        echo NEXTAUTH_SECRET=your-secret-key-here
        echo NEXTAUTH_URL=http://localhost:3000
        echo.
        echo # Database ^(Replace with your database URL^)
        echo DATABASE_URL=postgresql://username:password@localhost:5432/aivoice
        echo.
        echo # OAuth Providers ^(Optional - Replace with your credentials^)
        echo GOOGLE_CLIENT_ID=your-google-client-id
        echo GOOGLE_CLIENT_SECRET=your-google-client-secret
        echo MICROSOFT_CLIENT_ID=your-microsoft-client-id
        echo MICROSOFT_CLIENT_SECRET=your-microsoft-client-secret
        echo.
        echo # Email Service ^(Replace with your email service credentials^)
        echo EMAIL_SERVER=smtp://username:password@smtp.example.com:587
        echo EMAIL_FROM=noreply@yourdomain.com
        echo.
        echo # AI API Keys ^(Replace with your API keys^)
        echo OPENAI_API_KEY=your-openai-api-key
        echo ANTHROPIC_API_KEY=your-anthropic-api-key
        echo.
        echo # Optional: Monitoring and Analytics
        echo SENTRY_DSN=your-sentry-dsn
        echo GOOGLE_ANALYTICS_ID=your-ga-id
    ) > .env.local
    echo ✅ Environment file created at .env.local
    echo ⚠️  Please update the environment variables with your actual values
) else (
    echo ✅ Environment file already exists
)

REM Create additional required directories
echo 📁 Creating directory structure...
if not exist "src\components\tables" mkdir "src\components\tables"
if not exist "src\components\modals" mkdir "src\components\modals"
if not exist "src\components\charts" mkdir "src\components\charts"
if not exist "src\components\cards" mkdir "src\components\cards"
if not exist "src\app\calls" mkdir "src\app\calls"
if not exist "src\app\campaigns" mkdir "src\app\campaigns"
if not exist "src\app\billing" mkdir "src\app\billing"
if not exist "src\app\team" mkdir "src\app\team"
if not exist "src\app\integrations" mkdir "src\app\integrations"
if not exist "src\app\admin" mkdir "src\app\admin"
if not exist "public\images" mkdir "public\images"
if not exist "public\icons" mkdir "public\icons"

REM Generate some placeholder files to avoid import errors
echo 📄 Creating placeholder components...

echo export default function AgentTable({ agents, isLoading, onEdit, onDelete }: any) { return ^<div^>Agent Table - To be implemented^</div^>; } > "src\components\tables\AgentTable.tsx"

echo export default function RecentCallsTable({ calls }: any) { return ^<div^>Recent Calls Table - To be implemented^</div^>; } > "src\components\tables\RecentCallsTable.tsx"

echo export default function TenantTable({ tenants, isLoading }: any) { return ^<div^>Tenant Table - To be implemented^</div^>; } > "src\components\tables\TenantTable.tsx"

echo export default function AgentModal({ isOpen, onClose, agent, onSave }: any) { return isOpen ? ^<div^>Agent Modal - To be implemented^</div^> : null; } > "src\components\modals\AgentModal.tsx"

echo export default function CallsChart({ data }: any) { return ^<div^>Calls Chart - To be implemented^</div^>; } > "src\components\charts\CallsChart.tsx"

echo export default function SentimentChart({ data }: any) { return ^<div^>Sentiment Chart - To be implemented^</div^>; } > "src\components\charts\SentimentChart.tsx"

echo export default function SystemHealthChart({ data }: any) { return ^<div^>System Health Chart - To be implemented^</div^>; } > "src\components\charts\SystemHealthChart.tsx"

echo export default function RevenueChart({ data }: any) { return ^<div^>Revenue Chart - To be implemented^</div^>; } > "src\components\charts\RevenueChart.tsx"

echo export default function AgentStatusCard({ agent }: any) { return ^<div^>Agent Status Card - To be implemented^</div^>; } > "src\components\cards\AgentStatusCard.tsx"

echo ✅ Placeholder components created

REM Build the project to ensure everything works
echo 🏗️ Building project...
call npm run build

echo.
echo 🎉 Setup complete!
echo.
echo 📋 Next steps:
echo 1. Update environment variables in .env.local
echo 2. Set up your database and run migrations
echo 3. Configure OAuth providers (optional)
echo 4. Start the development server: npm run dev
echo.
echo 🔗 Useful commands:
echo   npm run dev          - Start development server
echo   npm run build        - Build for production
echo   npm run lint         - Run linter
echo   npm run type-check   - Check TypeScript types
echo.
echo 📚 Documentation: See README.md for detailed information
echo 🐛 Issues: Report bugs at https://github.com/your-org/aivoice-dash/issues

pause