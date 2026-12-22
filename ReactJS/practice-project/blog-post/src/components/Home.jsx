import React from "react";
import { posts } from "../data";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div>
      <h2>Blog Posts</h2>
      <div>
        {posts.map((posts) => {
          return (
            <div key={posts.id}>
              <h3> {posts.title}</h3>
              <p>{posts.content}</p>
              <Link to={`/posts/${posts.id}`}>View More</Link>
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
