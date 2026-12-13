import React from 'react';
import type { Contact } from '../types/contact';

interface ContactItemProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export const ContactItem: React.FC<ContactItemProps> = ({
  contact,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="contact-card">
      <div className="contact-info">
        <div className="contact-name">
          {contact.firstName} {contact.lastName}
        </div>
        <div className="contact-detail">{contact.email}</div>
        <div className="contact-detail">{contact.phone}</div>
      </div>
      <div className="contact-actions">
        <button
          type="button"
          className="btn btn-edit"
          onClick={() => onEdit(contact)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(contact.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};