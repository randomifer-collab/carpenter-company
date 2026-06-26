import { NextRequest, NextResponse } from 'next/server';

// This is a server-side API route that will list all files in the video carpenter frames folder
export async function GET(request: NextRequest) {
  try {
    // List all files in the video carpenter frames directory
    const fs = require('fs');
    const path = require('path');
    
    const framesDir = path.join(process.cwd(), 'public', 'video%20carpenter%20frames');
    
    // Check if directory exists
    if (!fs.existsSync(framesDir)) {
      return NextResponse.json([], { status: 200 });
    }
    
    // Read all files in the directory
    const files = fs.readdirSync(framesDir);
    
    // Filter only JPG files and return their names
    const jpgFiles = files.filter((file: string) => 
      file.toLowerCase().endsWith('.jpg')
    );
    
    return NextResponse.json(jpgFiles, { status: 200 });
    
  } catch (error) {
    console.error('Error listing frames:', error);
    return NextResponse.json([], { status: 500 });
  }
}