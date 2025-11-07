import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  const API_URL = "http://localhost:5000/api/contact";

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setContacts(data.payload);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Add contact
  const addContact = async (contact) => {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contact, phone: Number(contact.phone) })
      });
      fetchContacts();
    } catch (err) {
      console.error("Error adding contact:", err);
    }
  };

  // Update contact
  const updateContact = async (id, updatedContact) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...updatedContact, phone: Number(updatedContact.phone) })
      });
      setEditingContact(null);
      fetchContacts();
    } catch (err) {
      console.error("Error updating contact:", err);
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchContacts();
    } catch (err) {
      console.error("Error deleting contact:", err);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">📇 Contact App</h1>

      <ContactForm
        addContact={addContact}
        updateContact={updateContact}
        editingContact={editingContact}
        setEditingContact={setEditingContact}
      />

      <ContactList
        contacts={contacts}
        deleteContact={deleteContact}
        setEditingContact={setEditingContact}
      />
    </div>
  );
}

export default App;
