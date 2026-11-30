import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const download = searchParams.get('download') === 'true';

  try {
    const filePath = path.join(process.cwd(), 'public', 'Yashveer-Singh-Resume.pdf');
    if (fs.existsSync(filePath)) {
      const fileBuffer = fs.readFileSync(filePath);
      return new NextResponse(fileBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': download
            ? 'attachment; filename="Yashveer-Singh-Resume.pdf"'
            : 'inline; filename="Yashveer-Singh-Resume.pdf"',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      });
    }
  } catch (error) {
    console.error('Error serving local resume file:', error);
  }

  // Fallback redirect if local file is missing
  return NextResponse.redirect(new URL('/Yashveer-Singh-Resume.pdf', request.url));
}

