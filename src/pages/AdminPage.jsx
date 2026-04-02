import { useEffect, useState } from "react";

function AdminPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/contact")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <h1>Messages</h1>

      {data.map((item, index) => (
        <div key={index}>
          <p>{item.name}</p>
          <p>{item.email}</p>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;