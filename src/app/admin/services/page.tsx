export const dynamic = "force-dynamic";
import { prisma } from '@/lib/prisma';



import ServiceManager from './ServiceManager';

export default async function AdminServices() {
  const services = await prisma.service.findMany({
    orderBy: { createdAt: 'desc' }
  });
  
  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Services & Hairstyles</h1>
        <p>Manage offerings and pricing.</p>
      </div>

      <ServiceManager initialServices={services} />
    </div>
  );
}
