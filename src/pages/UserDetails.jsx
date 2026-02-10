import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";

function UserDetails() {
  const location  = useLocation();
  const user = location.state; 
  const navigate = useNavigate();
  return (
    <div className="container mt-5">
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <Button className="btn btn-secondary" onClick={() => navigate(-1)}>Back</Button>
    </div>
  );
}

export default UserDetails;
