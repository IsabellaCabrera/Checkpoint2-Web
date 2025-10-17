import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import type { RootState } from "../redux/store";
import { addFavoriteComment, saveComments } from "../redux/slices/CommentSlice";


export const CommentList = () => {
  const comments = useSelector(
    (state: RootState) => state.commentsState.comments
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const getComments = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1/comments"
        ).then((res) => res.json());
        console.log(res);

        dispatch(saveComments(res));
      } catch (error) {
        console.error(error);
      }
    };
    getComments();
  }, [comments.length, dispatch]);

   const handleFavorites = () =>{
    dispatch(addFavoriteComment(comments))
    navigate("/favorites")
   }
  return (
    <>
      <h1>Comment List</h1>
      <button onClick={() => navigate("/add")}>Add Comment</button>
      <section>
        {comments.map((comment) => (
          <article key={comment.id}>
            <p>{comment.name}</p>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
            <button onClick={() => navigate(`/edit/${comment.id}`)}>
              Edit
            </button>
            <button onClick={() =>  handleFavorites()}>favorites</button>
          </article>
        ))} 
      </section>
    </>
  );
};