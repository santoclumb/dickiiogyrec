import React from 'react';

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} className="course-card-img" />
      <div className="course-card-body">
        <span className="course-tag">{course.category}</span>
        <h3>{course.title}</h3>
        <p className="course-instructor">👤 {course.instructor}</p>
        <div className="course-meta">
          <span>⭐ {course.rating}</span>
          <span>📚 {course.lessons} уроков</span>
        </div>
        <p className="course-price">{course.price.toLocaleString()} ₸</p>
      </div>
    </div>
  );
}

export default CourseCard;
