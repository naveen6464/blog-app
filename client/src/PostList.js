import React, { useEffect, useState } from 'react';

const PostItem = React.memo(({ post, onSelect }) => (
  <li
    onClick={() => onSelect(post._id)}
    className="cursor-pointer p-4 mb-2 bg-gray-100 rounded hover:bg-blue-100 transition"
  >
    <h3 className="text-xl font-semibold text-blue-700">{post.title}</h3>
    <p className="text-gray-600">{post.author}</p>
  </li>
));

function PostList({ onSelect }) {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch('/posts').then(res => res.json()).then(setPosts);
  }, []);
  return (
    <ul className="divide-y divide-gray-200">
      {posts.map(post => <PostItem key={post._id} post={post} onSelect={onSelect} />)}
    </ul>
  );
}
export default React.memo(PostList);
