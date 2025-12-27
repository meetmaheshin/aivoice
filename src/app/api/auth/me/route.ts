import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'No token provided' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Mock token validation - in a real app, you'd verify the JWT
    if (token.startsWith('mock-jwt-token-')) {
      // Extract user type from token
      if (token.includes('admin')) {
        const user = {
          id: '1',
          email: 'admin@example.com',
          firstName: 'Admin',
          lastName: 'User',
          role: 'super-admin',
          tenantId: null,
          avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
        };
        return NextResponse.json(user);
      } else if (token.includes('client')) {
        const user = {
          id: '2',
          email: 'client@example.com',
          firstName: 'Client',
          lastName: 'Admin',
          role: 'client-admin',
          tenantId: 'tenant-1',
          company: 'Demo Company',
          avatar: 'https://ui-avatars.com/api/?name=Client+Admin&background=0D8ABC&color=fff',
        };
        return NextResponse.json(user);
      } else if (token.includes('demo')) {
        const user = {
          id: '3',
          email: 'demo@aivoice.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'client-user',
          tenantId: 'tenant-1',
          company: 'Demo Company',
          avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=0D8ABC&color=fff',
        };
        return NextResponse.json(user);
      }
    }

    return NextResponse.json(
      { success: false, message: 'Invalid token' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Authentication failed' },
      { status: 500 }
    );
  }
}