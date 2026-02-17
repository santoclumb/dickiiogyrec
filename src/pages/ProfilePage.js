import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data';

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="section">
      <div className="container">
        <div className="profile-header">
          <div>
            <h1>Привет, {user.name}!</h1>
            <p className="text-gray">{user.email}</p>
          </div>
          <button className="btn-outline" onClick={handleLogout}>Выйти</button>
        </div>

        {/* Информация */}
        <div className="profile-info">
          <div className="info-card">
            <span className="info-label">Имя</span>
            <span>{user.name}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Роль</span>
            <span>Студент</span>
          </div>
        </div>

        {/* Доступные курсы */}
        <h2 className="mt-30">Доступные курсы</h2>
        <div className="courses-grid">
          {courses.slice(0, 3).map(course => (
            <div key={course.id} className="course-card">
              <img src={course.image} alt={course.title} className="course-card-img" />
              <div className="course-card-body">
                <h3>{course.title}</h3>
                <span className="course-instructor">👤 {course.instructor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
