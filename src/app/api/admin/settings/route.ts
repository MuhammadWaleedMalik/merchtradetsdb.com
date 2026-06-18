import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import Settings from '@/models/Settings';

export async function GET(req: Request) {
  try {
    await connectDB();
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    if (decoded.role !== 'ADMIN') return NextResponse.json({ error: 'Not authorized' }, { status: 403 });

    const { contactEmail, phone } = await req.json();

    await connectDB();
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({ contactEmail, phone });
    } else {
      settings.contactEmail = contactEmail;
      settings.phone = phone;
      await settings.save();
    }

    return NextResponse.json({ message: 'Settings updated successfully', settings });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
