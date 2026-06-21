import { NextResponse } from 'next/server';
import { getAppointments, saveAppointments } from '@/lib/db';
import { cookies } from 'next/headers';

const ADMIN_TOKEN = 'savita_secret_admin_session_token_2026';

async function isAuthorized() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  return token === ADMIN_TOKEN;
}

export async function GET() {
  const authorized = await isAuthorized();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const appointments = getAppointments();
  return NextResponse.json(appointments);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, date, time, doctor, symptoms } = body;
    
    if (!name || !phone || !date || !time) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    const appointments = getAppointments();
    
    // Capacity Check: Max 3 active patients per slot
    const activeInSlot = appointments.filter(
      apt => apt.date === date && apt.time === time && apt.status !== 'Cancelled'
    );
    if (activeInSlot.length >= 3) {
      return NextResponse.json(
        { error: 'This time slot is fully booked (maximum 3 patients allowed). Please choose another date or time slot.' },
        { status: 409 }
      );
    }

    const newApt = {
      id: `apt-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : '',
      date,
      time,
      doctor: doctor || 'Dr. Rohit Patel',
      symptoms: symptoms ? symptoms.trim() : '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    appointments.unshift(newApt);
    saveAppointments(appointments);
    
    return NextResponse.json(newApt, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(request) {
  const authorized = await isAuthorized();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    
    if (!id) {
      return NextResponse.json({ error: 'Missing appointment ID' }, { status: 400 });
    }
    
    const appointments = getAppointments();
    const index = appointments.findIndex(apt => apt.id === id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    // Capacity Check: If slot is being updated, verify it doesn't exceed 3 active appointments
    const targetDate = updates.date !== undefined ? updates.date : appointments[index].date;
    const targetTime = updates.time !== undefined ? updates.time : appointments[index].time;
    const targetStatus = updates.status !== undefined ? updates.status : appointments[index].status;

    if (
      (updates.date !== undefined || updates.time !== undefined || (updates.status !== undefined && targetStatus !== 'Cancelled')) &&
      targetStatus !== 'Cancelled'
    ) {
      const activeInSlot = appointments.filter(
        apt => apt.id !== id && apt.date === targetDate && apt.time === targetTime && apt.status !== 'Cancelled'
      );
      if (activeInSlot.length >= 3) {
        return NextResponse.json(
          { error: 'Cannot schedule: This slot has reached its capacity limit (maximum 3 active patients allowed).' },
          { status: 409 }
        );
      }
    }
    
    const oldStatus = appointments[index].status;
    appointments[index] = {
      ...appointments[index],
      ...updates
    };
    
    saveAppointments(appointments);
    
    // Simulate notification when status becomes "Confirmed"
    let statusMessage = null;
    if (updates.status === 'Confirmed' && oldStatus !== 'Confirmed') {
      statusMessage = `Notification sent: Confirmation SMS sent to ${appointments[index].phone} for their slot with ${appointments[index].doctor} on ${appointments[index].date} at ${appointments[index].time}!`;
    }
    
    return NextResponse.json({
      appointment: appointments[index],
      notification: statusMessage
    });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request) {
  const authorized = await isAuthorized();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Missing appointment ID' }, { status: 400 });
    }
    
    const appointments = getAppointments();
    const filtered = appointments.filter(apt => apt.id !== id);
    
    if (appointments.length === filtered.length) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }
    
    saveAppointments(filtered);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
