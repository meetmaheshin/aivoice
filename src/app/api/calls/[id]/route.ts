import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../../lib/vapi';

// GET /api/calls/[id] - Get a specific call
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const vapiClient = getVapiClient();
    const call = await vapiClient.getCall(params.id);

    return NextResponse.json({
      success: true,
      data: call,
    });
  } catch (error) {
    console.error('Error fetching call:', error);
    const vapiError = handleVapiError(error);
    
    return NextResponse.json(
      {
        success: false,
        error: vapiError.message,
        code: vapiError.code,
      },
      { status: vapiError.statusCode || 500 }
    );
  }
}

// POST /api/calls/[id]/end - End a specific call
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { pathname } = new URL(request.url);
    
    if (pathname.endsWith('/end')) {
      const vapiClient = getVapiClient();
      const call = await vapiClient.endCall(params.id);

      return NextResponse.json({
        success: true,
        data: call,
        message: 'Call ended successfully',
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid endpoint',
      },
      { status: 404 }
    );
  } catch (error) {
    console.error('Error ending call:', error);
    const vapiError = handleVapiError(error);
    
    return NextResponse.json(
      {
        success: false,
        error: vapiError.message,
        code: vapiError.code,
      },
      { status: vapiError.statusCode || 500 }
    );
  }
}