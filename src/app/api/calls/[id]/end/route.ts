import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../../../lib/vapi';

// POST /api/calls/[id]/end - End a specific call
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const vapiClient = getVapiClient();
    const call = await vapiClient.endCall(params.id);

    return NextResponse.json({
      success: true,
      data: call,
      message: 'Call ended successfully',
    });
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