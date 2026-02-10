import { useParams, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import {getUserById} from "../routes/services/userService";
import Button from "../components/Button";

function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    getUserById(id).then((res) => setFormData(res.data));
  }, [id]);

  const handleUpdate = () => {
    console.log("Updated:", formData);
    alert("Updated (Dummy API)");
    navigate("/User"); // Go back to previous page
  };

  return (
    <div className="container mt-5">
      <h2>Edit User</h2>
      <input className="form-control mb-3" value={formData.name || ""}  onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
      <input className="form-control mb-3" value={formData.email || ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })}/>
      <Button className="btn btn-success me-2" onClick={handleUpdate}>Update</Button>
      <Button className="btn btn-secondary" onClick={() => navigate(-1)}>Close</Button>
    </div>
  );
}

export default UserEdit;
