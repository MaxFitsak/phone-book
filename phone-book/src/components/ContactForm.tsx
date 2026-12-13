import React, { useState, useEffect } from 'react';
import type { Contact } from '../types/contact';

interface ContactFormProps {
  editingContact: Contact | null;
  onSubmit: (contactData: Omit<Contact, 'id'>, id?: string) => void;
  onCancelEdit: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  editingContact,
  onSubmit,
  onCancelEdit,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (editingContact) {
      setFirstName(editingContact.firstName);
      setLastName(editingContact.lastName);
      setEmail(editingContact.email);
      setPhone(editingContact.phone);
    } else {
      resetForm();
    }
  }, [editingContact]);

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      alert('Заполни все поля!');
      return;
    }

    onSubmit(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      editingContact?.id
    );

    if (!editingContact) {
      resetForm();
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>First Name:</label>
        <input
          type="text"
          placeholder="Enter first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Last Name:</label>
        <input
          type="text"
          placeholder="Enter last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Phone:</label>
        <input
          type="tel"
          placeholder="+38 (044) 123-4567"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      {editingContact ? (
        <div className="form-edit-actions">
          <button type="submit" className="btn btn-primary">
            Save
          </button>
          <button type="button" className="btn btn-cancel" onClick={onCancelEdit}>
            Cancel
          </button>
        </div>
      ) : (
        <button type="submit" className="btn btn-primary btn-full">
          Add
        </button>
      )}
    </form>
  );
};