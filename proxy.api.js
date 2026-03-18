import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export default function proxy() {
  return NextResponse.next()
}
