import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../../lib/vapi';

// GET /api/analytics/detailed - Get detailed analytics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!startDate || !endDate) {
      return NextResponse.json(
        {
          success: false,
          error: 'Start date and end date are required for detailed analytics',
        },
        { status: 400 }
      );
    }

    const vapiClient = getVapiClient();
    const analytics = await vapiClient.getAnalytics({ start: startDate, end: endDate });

    return NextResponse.json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    console.error('Error fetching detailed analytics:', error);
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