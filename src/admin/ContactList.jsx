import { useEffect, useState } from "react";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/contacts")
      .then(res => res.json())
      .then(data => {
        console.log("FRONTEND DATA:", data); // 👈 CHECK THIS
        setContacts(data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Contact Messages</h2>

      {contacts.length === 0 ? (
        <p>No messages found</p>
      ) : (
        contacts.map((c) => (
          <div key={c._id}>
            <h3>{c.name}</h3>
            <p>{c.email}</p>
            <p>{c.phone}</p>
            <p>{c.subject}</p>
            <p>{c.message}</p>
          </div>
        ))
      )}
    </div>
  );
}