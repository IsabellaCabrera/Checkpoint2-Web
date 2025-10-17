import React, { useState } from "react";
import { useDispatch } from "react-redux";

import { useNavigate } from "react-router";
import { addComment } from "../redux/slices/CommentSlice";
export const EditComments = () => {
 
const [form, setForm] = useState({
    name: comment.name,
    email: comment.email,
    body: comment.body,
  });
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    };
    
    const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) =>{
      e.preventDefault()
      dispatch(addComment(form))
      navigate("/")
    }

  return (
   <>
      <h1>Edit comment</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleForm}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleForm}
        />
        <input
          type="text"
          name="body"
          placeholder="Add new comment"
          value={form.body}
          onChange={handleForm}
        />
        <button type="submit">Add Comment</button>
      </form>
    </>
  );
};