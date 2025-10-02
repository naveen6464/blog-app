import React, { Suspense, useCallback } from 'react';
import './App.css';

const PostList = React.lazy(() => import('./PostList'));
const PostView = React.lazy(() => import('./PostView'));
const PostForm = React.lazy(() => import('./PostForm'));

function App() {
  const [view, setView] = React.useState('list');
  const [selectedId, setSelectedId] = React.useState(null);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    setView('view');
  }, []);

  const handleCreate = useCallback(() => {
    setView('create');
    setSelectedId(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <h1 className="text-4xl font-bold mb-6 text-blue-700">Blog MVP</h1>
      <button
        onClick={handleCreate}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
      >
        New Post
      </button>
      <div className="w-full max-w-2xl bg-white rounded-lg shadow p-6">
        <Suspense fallback={<div className="text-center text-gray-400">Loading...</div>}>
          {view === 'list' && <PostList onSelect={handleSelect} />}
          {view === 'view' && <PostView id={selectedId} onBack={() => setView('list')} />}
          {view === 'create' && <PostForm onDone={() => setView('list')} />}
        </Suspense>
      </div>
    </div>
  );
}

export default App;
