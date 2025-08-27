import React from "react";
import { useForm } from "react-hook-form";

export default function UserForm({ onAdd }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    const newUser = { id: Date.now(), ...data };
    onAdd(newUser);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Name" required />
      <input {...register("username")} placeholder="Username" required />
      <input {...register("email")} placeholder="Email" required />
      <button type="submit">Add User</button>
    </form>
  );
}
