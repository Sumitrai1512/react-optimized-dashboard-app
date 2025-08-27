import React, { useMemo } from "react";
import useSWR from "swr";
import axios from "axios";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";

const fetcher = (url) => axios.get(url).then(res => res.data);

export default function Dashboard({ onSelectUser }) {
  const { data: users, mutate } = useSWR("https://jsonplaceholder.typicode.com/users", fetcher);

  const sortedUsers = useMemo(() => {
    if (!users) return [];
    return [...users].sort((a, b) => a.name.localeCompare(b.name));
  }, [users]);

  return (
    <div>
      <UserForm onAdd={(newUser) => mutate([...users, newUser], false)} />
      <UserList users={sortedUsers} onSelectUser={onSelectUser} />
    </div>
  );
}
