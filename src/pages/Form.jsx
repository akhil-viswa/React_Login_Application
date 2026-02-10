import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Loading from "../components/Loader";
import { getUsers } from "../routes/services/userService";
import useFetch from "../hooks/useFetch";

function Form() {
  const { data: users, loading, error } = useFetch(getUsers, []);
  const navigate = useNavigate();
  const clickTimeout = useRef(null);

  const handleRowClick = (user) => {
    if (clickTimeout.current) {
      clearTimeout(clickTimeout.current);
      clickTimeout.current = null;
      navigate(`/user-edit/${user.id}`);
    } else {
      clickTimeout.current = setTimeout(() => {
       navigate("/user-details", { state : user });
        clickTimeout.current = null;
      }, 250);
    }
  };

  if (loading) return <Loading />;

  if (error)
    return (
      <div className="text-center text-danger mt-5">
        Error: {error}
      </div>
    );

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Users</h2>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Website</th>
          </tr>
        </thead>

        <tbody>
          {users?.map((user) => (
            <tr
              key={user.id}
              style={{ cursor: "pointer" }}
              onClick={() => handleRowClick(user)}
            >
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Form;
