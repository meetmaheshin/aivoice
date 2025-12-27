import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../../lib/vapi';

// GET /api/analytics/metrics - Get overall metrics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;

    const timeRange = startDate && endDate ? { start: startDate, end: endDate } : undefined;

    const vapiClient = getVapiClient();
    const metrics = await vapiClient.getMetrics(timeRange);

    return NextResponse.json({
      success: true,
      data: metrics,
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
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