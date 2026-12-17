import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import connectDB from '@/lib/db';
import User from '@/models/User';

import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

async function session(cookieName: string) {
  const token = (await cookies()).get(cookieName)?.value;
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
    return typeof claims === 'string' ? null : claims;
  } catch {
    return null;
  }
}


export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const claims = await session('token');
    if (!claims || claims.role === 'ADMIN' || typeof claims.userId !== 'string') return signIn();
    await connectDB();
    const user = await User.findById(claims.userId);
    if (!user || user.role === 'ADMIN') return signIn();
    user.plan = plans[plan];
    user.planMode = 'demo';
    await user.save();
    return NextResponse.json({ demo: true, plan: user.plan });
  } catch {
    return checkoutError();
  }
}
