import React, { useState } from 'react';
import type { Contact } from './types/contact';
import { SearchBar } from './components/SearchBar';
import { ContactForm } from './components/ContactForm';
import { ContactList } from './components/ContactList';
import './App.css';

const STORAGE_KEY = 'phone_book_contacts';

const INITIAL_CONTACTS: Contact[] = [];

export const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const handleSaveContact = (contactData: Omit<Contact, 'id'>, id?: string) => {
    if (id) {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...contactData, id } : c))
      );
      setEditingContact(null);
    } else {
      const newContact: Contact = {
        ...contactData,
        id: Date.now().toString(),
      };
      setContacts((prev) => [...prev, newContact]);
    }
  };

  const handleDeleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (editingContact?.id === id) {
      setEditingContact(null);
    }
  };

  const handleSaveToStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    alert('Список контактов сохранён в localStorage!');
  };

  const handleLoadFromStorage = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setContacts(JSON.parse(saved));
        setEditingContact(null);
      } catch {
        alert('Помилка читання localStorage');
      }
    } else {
      alert('В localStorage немає збережених');
    }
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.lastName.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Phone Book</h1>

      <div className="main-container">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSave={handleSaveToStorage}
          onLoad={handleLoadFromStorage}
        />

        <div className="content-grid">
          <ContactForm
            editingContact={editingContact}
            onSubmit={handleSaveContact}
            onCancelEdit={() => setEditingContact(null)}
          />

          <ContactList
            contacts={filteredContacts}
            onEdit={(contact) => setEditingContact(contact)}
            onDelete={handleDeleteContact}
          />
        </div>
      </div>
    </div>
  );
};

export default App;