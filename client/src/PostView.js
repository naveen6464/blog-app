import React, { useEffect, useState } from 'react';
function PostView({ id, onBack }) {
  const [post, setPost] = useState(null);
  useEffect(() => {
    fetch(`/posts/${id}`).then(res => res.json()).then(setPost);
  }, [id]);
  if (!post) return <div className="text-center text-gray-400">Loading...</div>;
  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
      >
        Back
      </button>
      <h2 className="text-2xl font-bold text-blue-700">{post.title}</h2>
      <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
      <small className="block text-gray-500">By {post.author}</small>
    </div>
  );
}
export default React.memo(PostView);

module.exports = {
  plugins: [
    require('@tailwindcss/postcss')({}),
    require('autoprefixer'),
  ],
};
