import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    if (decoded.role !== 'ADMIN') return NextResponse.json({ error: 'Not authorized' }, { status: 403 });

    await connectDB();
    const resolvedParams = await params;
    await User.findByIdAndDelete(resolvedParams.id);
    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    if (decoded.role !== 'ADMIN') return NextResponse.json({ error: 'Not authorized' }, { status: 403 });

    await connectDB();
    const resolvedParams = await params;
    const { seize } = await req.json(); // boolean

    const user = await User.findById(resolvedParams.id);
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    user.planSeized = seize;
    await user.save();

    return NextResponse.json({ message: 'User plan status updated', user });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
