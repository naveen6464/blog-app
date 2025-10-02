import React, { useState } from 'react';
function PostForm({ onDone }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, author })
    });
    onDone();
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        required
        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
      />
      <input
        value={author}
        onChange={e => setAuthor(e.target.value)}
        placeholder="Author"
        required
        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
      />
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Content"
        required
        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300 min-h-[120px]"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
      >
        Create
      </button>
    </form>
  );
}
export default React.memo(PostForm);
