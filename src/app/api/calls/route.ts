import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../lib/vapi';

// GET /api/calls - List all calls
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const assistantId = searchParams.get('assistantId') || undefined;
    const status = searchParams.get('status') as any || undefined;
    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
    const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined;

    const vapiClient = getVapiClient();
    const response = await vapiClient.getCalls({
      assistantId,
      status,
      startDate,
      endDate,
      limit,
      offset,
    });

    return NextResponse.json({
      success: true,
      data: response.data || response,
      pagination: response.pagination,
    });
  } catch (error) {
    console.error('Error fetching calls:', error);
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

// POST /api/calls - Create a new call
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.type) {
      return NextResponse.json(
        {
          success: false,
          error: 'Call type is required (inboundPhoneCall, outboundPhoneCall, or webCall)',
        },
        { status: 400 }
      );
    }

    if (body.type === 'outboundPhoneCall' && !body.customer?.number) {
      return NextResponse.json(
        {
          success: false,
          error: 'Customer phone number is required for outbound calls',
        },
        { status: 400 }
      );
    }

    const vapiClient = getVapiClient();
    const call = await vapiClient.createCall(body);

    return NextResponse.json({
      success: true,
      data: call,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating call:', error);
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