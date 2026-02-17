import React from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';

function HomePage() {
  const featured = courses.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Учись онлайн<br /><span className="accent">с лучшими</span></h1>
          <p>Более 50 курсов по программированию, дизайну и маркетингу</p>
          <div className="hero-btns">
            <Link to="/courses" className="btn-primary">Смотреть курсы</Link>
            <Link to="/register" className="btn-outline">Начать бесплатно</Link>
          </div>
        </div>
      </section>

      {/* Популярные курсы */}
      <section className="section">
        <div className="container">
          <h2>Популярные курсы</h2>
          <div className="courses-grid">
            {featured.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="center mt-20">
            <Link to="/courses" className="btn-outline">Все курсы →</Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="section section-gray">
        <div className="container">
          <h2>Почему EduFlow?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🎓</span>
              <h3>50+ курсов</h3>
              <p>По актуальным IT-направлениям</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⏱</span>
              <h3>Своё время</h3>
              <p>Учись когда удобно, без дедлайнов</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🏆</span>
              <h3>Сертификат</h3>
              <p>Подтверди свои знания документом</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
