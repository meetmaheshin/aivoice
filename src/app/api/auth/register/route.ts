import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, firstName, lastName, company, role } = body;

    // Simulate API processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock user creation
    const user = {
      id: Date.now().toString(),
      email,
      firstName,
      lastName,
      company,
      role: role || 'client-user',
      tenantId: 'tenant-1',
      avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=0D8ABC&color=fff`,
    };

    return NextResponse.json({
      success: true,
      user,
      token: 'mock-jwt-token-new-' + Date.now(),
      message: 'Registration successful',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Registration failed' },
      { status: 400 }
    );
  }
}