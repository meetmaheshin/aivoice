import { NextRequest, NextResponse } from 'next/server';
import { getVapiClient, handleVapiError } from '../../../lib/vapi';

// GET /api/health - Health check for Vapi integration
export async function GET(request: NextRequest) {
  try {
    const vapiClient = getVapiClient();
    const health = await vapiClient.healthCheck();

    return NextResponse.json({
      success: true,
      data: {
        vapi: health,
        dashboard: {
          status: 'healthy',
          timestamp: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error('Health check failed:', error);
    const vapiError = handleVapiError(error);
    
    return NextResponse.json(
      {
        success: false,
        error: vapiError.message,
        data: {
          vapi: {
            status: 'unhealthy',
            timestamp: new Date().toISOString(),
          },
          dashboard: {
            status: 'healthy',
            timestamp: new Date().toISOString(),
          },
        },
      },
      { status: 503 }
    );
  }
}