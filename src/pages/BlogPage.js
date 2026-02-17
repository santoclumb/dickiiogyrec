import React, { useState, useEffect } from 'react';
import { posts } from '../data';

function BlogPage() {
  const [search, setSearch] = useState('');
  const [likes, setLikes] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('eduflow_likes') || '[]');
    setLikes(saved);
  }, []);

  const toggleLike = (id) => {
    const updated = likes.includes(id)
      ? likes.filter(l => l !== id)
      : [...likes, id];
    setLikes(updated);
    localStorage.setItem('eduflow_likes', JSON.stringify(updated));
  };

  const filtered = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="section">
      <div className="container">
        <h1>Блог</h1>

        <input
          type="text"
          className="search-input"
          placeholder="Поиск статей..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="posts-grid">
          {filtered.map(post => (
            <div key={post.id} className="post-card">
              <img src={post.image} alt={post.title} className="post-img" />
              <div className="post-body">
                <span className="course-tag">{post.category}</span>
                <h3>{post.title}</h3>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-footer">
                  <span className="post-author">✍ {post.author}</span>
                  <button
                    className={likes.includes(post.id) ? 'like-btn liked' : 'like-btn'}
                    onClick={() => toggleLike(post.id)}
                  >
                    {likes.includes(post.id) ? '♥' : '♡'} {post.likes + (likes.includes(post.id) ? 1 : 0)}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="no-results">Статьи не найдены.</p>
        )}
      </div>
    </div>
  );
}

export default BlogPage;
