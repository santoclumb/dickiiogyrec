import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';

const categories = ['Все', 'Программирование', 'Дизайн', 'Маркетинг'];

function CoursesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');

  const filtered = courses.filter(course => {
    const matchSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'Все' || course.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="section">
      <div className="container">
        <h1>Все курсы</h1>

        {/* Поиск */}
        <input
          type="text"
          className="search-input"
          placeholder="Поиск курсов..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Фильтр по категориям */}
        <div className="filter-btns">
          {categories.map(cat => (
            <button
              key={cat}
              className={category === cat ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="results-count">Найдено: {filtered.length}</p>

        {filtered.length > 0 ? (
          <div className="courses-grid">
            {filtered.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <p className="no-results">Ничего не найдено. Попробуйте другой запрос.</p>
        )}
      </div>
    </div>
  );
}

export default CoursesPage;
