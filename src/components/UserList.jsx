import React, {useState} from "react";
import UserCard from "./UserCard";

function UserList({ users, onSelectUser }) {

const [currentPage, setCurrentPage] = useState(1);
const usersPerPage = 5;

const indexOfLastUser = currentPage * usersPerPage;
const indexOfFirstUser = indexOfLastUser - usersPerPage;
const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

const totalPages = Math.ceil(users.length / usersPerPage);

return (
  <div className="user-list">
    <h2>User List</h2>
    <ul>
      {currentUsers.map((user) => (
        <li key={user.id} onClick={() => onSelectUser(user)}>
          {user.name}
        </li>
      ))}
    </ul>

    {/* Pagination buttons */}
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          className={currentPage === i + 1 ? "active" : ""}
          onClick={() => setCurrentPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  </div>
);

}

export default React.memo(UserList);
