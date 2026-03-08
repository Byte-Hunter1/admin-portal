'use server';

import { prisma } from '@/lib/prisma';
import { getUser } from '@/lib/auth';
import { revalidatePath } from 'next/cache';



async function requireAdmin() {
  const user = await getUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }
}

export async function updateAppointmentStatus(id: string, status: string) {
  await requireAdmin();
  await prisma.appointment.update({
    where: { id },
    data: { status }
  });
  revalidatePath('/admin');
}

export async function addService(data: FormData) {
  await requireAdmin();
  const name = data.get('name') as string;
  const description = data.get('description') as string;
  const price = parseFloat(data.get('price') as string);
  const duration = parseInt(data.get('duration') as string, 10);

  await prisma.service.create({
    data: { name, description, price, duration }
  });
  revalidatePath('/admin/services');
}

export async function updateService(id: string, data: FormData) {
  await requireAdmin();
  const name = data.get('name') as string;
  const description = data.get('description') as string;
  const price = parseFloat(data.get('price') as string);
  const duration = parseInt(data.get('duration') as string, 10);

  await prisma.service.update({
    where: { id },
    data: { name, description, price, duration }
  });
  revalidatePath('/admin/services');
}

export async function deleteService(id: string) {
  await requireAdmin();
  await prisma.service.delete({
    where: { id }
  });
  revalidatePath('/admin/services');
}
