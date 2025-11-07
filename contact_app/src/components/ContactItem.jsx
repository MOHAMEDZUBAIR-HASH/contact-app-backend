function ContactItem({ contact, deleteContact, setEditingContact }) {
  return (
    <li className="border p-2 mb-2 flex justify-between">
      <div>
        {contact.fname} {contact.lname} - {contact.phone} ({contact.loc})
      </div>
      <div>
        <button onClick={() => setEditingContact(contact)}>Edit</button>
        <button onClick={() => deleteContact(contact._id)}>Delete</button>
      </div>
    </li>
  );
}

export default ContactItem;
