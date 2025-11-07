import ContactItem from "./ContactItem";

function ContactList({ contacts, deleteContact, setEditingContact }) {
  if (!contacts.length) return <p>No contacts yet.</p>;
 

  return (
    <ul>
      {contacts.map(contact => (
        <ContactItem
          key={contact._id}
          contact={contact}
          deleteContact={deleteContact}
          setEditingContact={setEditingContact}
        />
      ))}
    </ul>
  );
}

export default ContactList;
