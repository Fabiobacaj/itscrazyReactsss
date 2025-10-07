import React from "react";
import { Link,Outlet } from "react-router-dom";

const Profile = () => {
  return (
    <div>
      <h1>Sono la pagina dei Profile</h1>
      <nav className="d-flex flex-row justify-content-center gap-2 ">
        <Link to="/Profile/2">Profilo 2</Link>
        <Link to="me">il mio Profilo</Link>
      </nav>
      <div>
        <Outlet/>
      </div>
    </div>
  );
};

export default Profile;
