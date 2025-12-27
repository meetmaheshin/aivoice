import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, VapiError, handleVapiError } from '../../../lib/vapi';

// GET /api/assistants - List all assistants
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name') || undefined;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
    const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined;

    const vapiClient = getVapiClient();
    const response = await vapiClient.getAssistants({
      name,
      limit,
      offset,
    });

    return NextResponse.json({
      success: true,
      data: response.data || response,
      pagination: response.pagination,
    });
  } catch (error) {
    console.error('Error fetching assistants:', error);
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

// POST /api/assistants - Create a new assistant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name) {
      return NextResponse.json(
        {
          success: false,
          error: 'Assistant name is required',
        },
        { status: 400 }
      );
    }

    if (!body.model) {
      return NextResponse.json(
        {
          success: false,
          error: 'Assistant model configuration is required',
        },
        { status: 400 }
      );
    }

    if (!body.voice) {
      return NextResponse.json(
        {
          success: false,
          error: 'Assistant voice configuration is required',
        },
        { status: 400 }
      );
    }

    const vapiClient = getVapiClient();
    const assistant = await vapiClient.createAssistant(body);

    return NextResponse.json({
      success: true,
      data: assistant,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating assistant:', error);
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