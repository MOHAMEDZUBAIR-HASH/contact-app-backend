import { useState, useEffect } from "react";

function ContactForm({ addContact, updateContact, editingContact, setEditingContact }) {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [phone, setPhone] = useState("");
  const [loc, setLoc] = useState("email");

  useEffect(() => {
    if (editingContact) {
      setFname(editingContact.fname);
      setLname(editingContact.lname);
      setPhone(editingContact.phone);
      setLoc(editingContact.loc);
    }
  }, [editingContact]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const contact = { fname, lname, phone, loc };

    if (editingContact) {
      updateContact(editingContact._id, contact);
    } else {
      addContact(contact);
    }

    setFname("");
    setLname("");
    setPhone("");
    setLoc("email");
    setEditingContact(null);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input type="text" placeholder="First Name" value={fname} onChange={e => setFname(e.target.value)} required />
      <input type="text" placeholder="Last Name" value={lname} onChange={e => setLname(e.target.value)} required />
      <input type="number" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required />
      <select value={loc} onChange={e => setLoc(e.target.value)}>
        <option value="email">Email</option>
        <option value="mobile">Mobile</option>
        <option value="sim">Sim</option>
      </select>
      <button type="submit">{editingContact ? "Update" : "Add"} Contact</button>
    </form>
  );
}

export default ContactForm;
