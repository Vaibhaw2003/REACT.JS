import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Student from "./components/Student";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(response => {
        setUsers(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  return (
    <div className="App">
      <h2>Student List</h2>
      <Student />

      {users.map(user => (
        <p className="p" key={user.id}>{user.name}</p>,
        <p className="p" key={user.email}>{user.email}</p>,
        <p className="p" key={user.phone}>{user.phone}</p>,
        <p className="p" key={user.website}>{user.website}</p>
      ))}
    </div>
  );
}

export default App;