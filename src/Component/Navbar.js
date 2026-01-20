import React from 'react';
import { useUser } from './UserContext';
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  const { user } = useUser();

  return (
    <nav className="main-navbar">
      <div className="logo">Logo</div>
      <div className="user-info">
        {user ? (
          <>
            <span>{user.username}</span>
            <FaUser size={25} color="#ff00ee" />
          </>
        ) : (
          <span>Guest</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;