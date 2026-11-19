import axios from "axios";

function AddUser() {

  const addStudent = () => {

    axios.post(
      "https://jsonplaceholder.typicode.com/users",
      {
        name: "Rahul",
        email: "rahul@gmail.com"
      }
    )
    .then(response => {
      console.log(response.data);
      alert("Student Added");
    })
    .catch(error => {
      console.log(error);
    });

  };

  return (
    <div>
      <h2>Add Student</h2>
      <button onClick={addStudent}>
        Add Student
      </button>
    </div>
  );
}

export default AddUser;