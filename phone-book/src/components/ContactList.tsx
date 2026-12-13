import React from 'react';
import type { Contact } from '../types/contact';
import { ContactItem } from './ContactItem';

interface ContactListProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export const ContactList: React.FC<ContactListProps> = ({
  contacts,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="contact-list-section">
      <h2>Contact List ({contacts.length})</h2>
      <div className="contact-list">
        {contacts.length === 0 ? (
          <p className="empty-message">Список контактів пустий</p>
        ) : (
          contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};