import { NextRequest, NextResponse } from 'next/server';

/**
 * Demo API: returns mock data. No Supabase/backend in this demo.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');

    if (!city) {
      return NextResponse.json(
        { error: 'City parameter is required' },
        { status: 400 }
      );
    }

    // Demo: return empty list (no backend). Replace with real Supabase when deploying with env vars.
    const offers: unknown[] = [];
    return NextResponse.json(offers);
  } catch (error) {
    console.error('Error fetching offers:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
