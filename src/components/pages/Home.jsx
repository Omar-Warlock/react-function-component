import { useEffect, useState } from "react";

function Home() {
  const [users, setUsers] = useState([]);
  const [searchInputValue, setSearchInputValue] = useState();
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((body) => setUsers(body));
  }, []);
  const searchUsers = function (e) {
    e.preventDefault();
    setSearchInputValue(
      users.filter((user) =>
        user.username.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  };
  return (
    <>
      <h1 className="text-center my-4">Users List</h1>
      <div className="container my-4">
        <input
          type="search"
          className="py-2 px-2 rounded-3"
          placeholder="search users"
          onChange={(e) => searchUsers(e)}
        />
      </div>
      {users.length > 0 ? (
        <div className="container">
          <table className="table table-striped table-hover table-bordered shadow-sm">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Username</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Failed to fetch</p>
      )}
    </>
  );
}

export default Home;
