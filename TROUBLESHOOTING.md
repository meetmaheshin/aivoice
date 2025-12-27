# Voice AI Dashboard - Troubleshooting Guide

## Common Issues and Solutions

### 1. VS Code showing "Cannot find module" errors for @/ imports

**Problem**: TypeScript can't resolve path aliases like `@/contexts/AuthContext`

**Solutions**:
1. **Restart VS Code** - Close and reopen VS Code completely
2. **Reload TypeScript Service**:
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "TypeScript: Reload Projects"
   - Press Enter
3. **Check tsconfig.json** - Ensure baseUrl and paths are correct:
   ```json
   {
     "baseUrl": ".",
     "paths": {
       "@/*": ["./src/*"]
     }
   }
   ```

### 2. CSS showing "Unknown at rule @tailwind" warnings

**Problem**: VS Code CSS linting doesn't understand Tailwind directives

**Solutions**:
1. **Install Tailwind CSS IntelliSense Extension** (already installed)
2. **Add to VS Code settings.json**:
   ```json
   {
     "css.lint.unknownAtRules": "ignore",
     "files.associations": {
       "*.css": "tailwindcss"
     }
   }
   ```

### 3. TypeScript "implicit any" errors

**Problem**: Some function parameters showing implicit any type

**Solutions**:
- These are minor type issues that don't affect functionality
- The app runs successfully despite these warnings
- Can be fixed by adding explicit type annotations

## Verification Steps

1. **Check if server is running**: 
   ```bash
   npm run dev
   ```
   Should show: `✓ Ready in X.Xs` and serve on http://localhost:3000

2. **Check TypeScript compilation**:
   ```bash
   npm run type-check
   ```
   Should complete without critical errors

3. **Test the application**:
   - Open http://localhost:3000
   - Try logging in with demo credentials:
     - Super Admin: `admin@example.com` / `password`
     - Client Admin: `client@example.com` / `password`
     - Demo User: `demo@aivoice.com` / `demo123`

## Demo Login Credentials

### 🔑 Available Test Accounts:

1. **Super Admin Access**
   - Email: `admin@example.com`
   - Password: `password`
   - Features: Full system access, tenant management, global analytics

2. **Client Admin Access**
   - Email: `client@example.com`
   - Password: `password`
   - Features: Company dashboard, agent management, billing, team management

3. **Client User Access**
   - Email: `demo@aivoice.com`
   - Password: `demo123`
   - Features: Basic dashboard, view calls, limited access

### 4. TypeError: Cannot read properties of undefined (reading 'replace')

**Problem**: JavaScript error when trying to call methods on undefined values

**Solutions**:
1. **Check for undefined values** - Always check if a value exists before calling methods:
   ```javascript
   // Instead of: call.type.replace(...)
   // Use: call.type ? call.type.replace(...) : 'Default'
   ```
2. **Add null checks** in components that display API data
3. **Provide fallback values** for missing or undefined properties

**Fixed in**: RecentCallsTable component - Added proper null checks for call properties

## Current Status

✅ **Application is functional** - Development server runs successfully
✅ **All major components work** - Authentication, dashboards, navigation
✅ **TypeScript compiles** - No build-breaking errors
⚠️ **VS Code warnings** - Mostly cosmetic IDE issues

The warnings you see are primarily **IDE/editor issues** and don't affect the actual functionality of the application. The development server runs successfully and all features work as expected.