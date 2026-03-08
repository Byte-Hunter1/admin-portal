'use client';

import { useState } from 'react';
import { addService, updateService, deleteService } from '@/app/actions/admin';
import type { Service } from '@prisma/client';

export default function ServiceManager({ initialServices }: { initialServices: Service[] }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  return (
    <div className="admin-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
        <h2>Services List</h2>
        <button 
          className="btn btn-primary btn-sm"
          onClick={() => setIsAdding(true)}
        >
          + Add New Service
        </button>
      </div>
      
      <div className="booking-table-wrapper">
        <table className="booking-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialServices.map(s => (
              <tr key={s.id}>
                <td><strong>{s.name}</strong></td>
                <td>{s.description || '-'}</td>
                <td>{s.duration} mins</td>
                <td>₹{s.price}</td>
                <td>
                  <button 
                    className="btn btn-outline btn-sm" 
                    style={{marginRight: '0.5rem'}}
                    onClick={() => setEditingService(s)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteService(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {initialServices.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>No services found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add / Edit */}
      {(isAdding || editingService) && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h3>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
            <form 
              action={async (formData) => {
                if (editingService) {
                  await updateService(editingService.id, formData);
                } else {
                  await addService(formData);
                }
                setIsAdding(false);
                setEditingService(null);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}
            >
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
                <input 
                  type="text" 
                  name="name" 
                  defaultValue={editingService?.name || ''} 
                  required 
                  style={inputStyle} 
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                <textarea 
                  name="description" 
                  defaultValue={editingService?.description || ''} 
                  style={{ ...inputStyle, minHeight: '60px' }} 
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Price (₹)</label>
                <input 
                  type="number" 
                  name="price" 
                  step="0.01"
                  defaultValue={editingService?.price || ''} 
                  required 
                  style={inputStyle} 
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Duration (mins)</label>
                <input 
                  type="number" 
                  name="duration" 
                  defaultValue={editingService?.duration || ''} 
                  required 
                  style={inputStyle} 
                />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button 
                  type="button" 
                  className="btn btn-outline" 
                  onClick={() => { setIsAdding(false); setEditingService(null); }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingService ? 'Save Changes' : 'Add Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Inline styles for simplicity in a quick modal
const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center',
  zIndex: 1000
};

const modalContentStyle: React.CSSProperties = {
  backgroundColor: 'var(--color-bg)', padding: '2rem', borderRadius: '8px', 
  width: '100%', maxWidth: '500px', border: '1px solid var(--color-border)',
  color: 'var(--color-text)'
};

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border)',
  backgroundColor: '#fff', color: '#000'
};
