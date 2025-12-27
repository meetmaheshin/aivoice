import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../../lib/vapi';

// GET /api/assistants/[id] - Get a specific assistant
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const vapiClient = getVapiClient();
    const assistant = await vapiClient.getAssistant(params.id);

    return NextResponse.json({
      success: true,
      data: assistant,
    });
  } catch (error) {
    console.error('Error fetching assistant:', error);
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

// PATCH /api/assistants/[id] - Update a specific assistant
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    
    const vapiClient = getVapiClient();
    const assistant = await vapiClient.updateAssistant(params.id, body);

    return NextResponse.json({
      success: true,
      data: assistant,
    });
  } catch (error) {
    console.error('Error updating assistant:', error);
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

// DELETE /api/assistants/[id] - Delete a specific assistant
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const vapiClient = getVapiClient();
    await vapiClient.deleteAssistant(params.id);

    return NextResponse.json({
      success: true,
      message: 'Assistant deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting assistant:', error);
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