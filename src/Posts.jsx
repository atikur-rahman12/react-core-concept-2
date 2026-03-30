import { use } from "react";
import Post from "./Post";

export default function Posts({ postsPromise }) {
  const posts = use(postsPromise);
  console.log(posts);

  return (
    <div className="postsCard">
      <h2>All Posts are here : {posts.length} Posts</h2>
      {
        posts.map(post => <Post post={post}></Post>)
      }
    </div>
  );
}
