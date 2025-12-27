import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulate API processing
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock user authentication - check both email and password
    if (email === 'admin@example.com' && password === 'password') {
      const user = {
        id: '1',
        email,
        firstName: 'Admin',
        lastName: 'User',
        role: 'super-admin',
        tenantId: null,
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
      };
      return NextResponse.json({ 
        success: true, 
        user,
        token: 'mock-jwt-token-admin-' + Date.now()
      });
    } else if (email === 'client@example.com' && password === 'password') {
      const user = {
        id: '2',
        email,
        firstName: 'Client',
        lastName: 'Admin',
        role: 'client-admin',
        tenantId: 'tenant-1',
        company: 'Demo Company',
        avatar: 'https://ui-avatars.com/api/?name=Client+Admin&background=0D8ABC&color=fff',
      };
      return NextResponse.json({ 
        success: true, 
        user,
        token: 'mock-jwt-token-client-' + Date.now()
      });
    } else if (email === 'demo@aivoice.com' && password === 'demo123') {
      const user = {
        id: '3',
        email,
        firstName: 'Demo',
        lastName: 'User',
        role: 'client-user',
        tenantId: 'tenant-1',
        company: 'Demo Company',
        avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=0D8ABC&color=fff',
      };
      return NextResponse.json({ 
        success: true, 
        user,
        token: 'mock-jwt-token-demo-' + Date.now()
      });
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Login failed' },
      { status: 400 }
    );
  }
}