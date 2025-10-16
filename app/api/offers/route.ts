import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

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

    // Fetch offers for the specified city (case-insensitive)
    const { data: offers, error } = await supabase
      .from('offers')
      .select('*')
      .ilike('destination', `%${city}%`)
      .order('price_bam', { ascending: true });

    if (error) {
      throw error;
    }

    return NextResponse.json(offers);
  } catch (error) {
    console.error('Error fetching offers:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
