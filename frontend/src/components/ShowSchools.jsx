import React, { useState, useEffect } from 'react';
import { schoolsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './ShowSchools.css';

const ShowSchools = () => {
  const navigate = useNavigate();
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSchools();
  }, []);

  useEffect(() => {
    const filtered = schools.filter(school =>
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.state.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSchools(filtered);
  }, [schools, searchTerm]);

  const fetchSchools = async () => {
    try {
      const response = await schoolsAPI.getAll();
      if (response.success) {
        setSchools(response.schools);
      } else {
        alert('Failed to fetch schools');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      alert('An error occurred while fetching schools');
    } finally {
      setLoading(false);
    }
  };

  const SchoolCard = ({ school }) => (
    <div className="school-card">
      <div className="school-image">
        {school.imageUrl ? (
          <img src={school.imageUrl} alt={school.name} />
        ) : (
          <div className="no-image">
            <span>🏫</span>
          </div>
        )}
        <div className="state-badge">{school.state}</div>
      </div>
      
      <div className="school-info">
        <h3 className="school-name">{school.name}</h3>
        <div className="school-location">
          <span className="location-icon">📍</span>
          <div>
            <p className="address">{school.address}</p>
            <p className="city">{school.city}, {school.state}</p>
          </div>
        </div>
        
        <div className="school-contact">
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span>{school.contact}</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <span>{school.email_id}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const LoadingSkeleton = () => (
    <div className="school-card loading">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-text"></div>
        <div className="skeleton-line skeleton-text short"></div>
      </div>
    </div>
  );

  return (
    <div className="schools-container">
      {/* Header */}
      <div className="schools-header">
        <div className="header-content">
          <div className="title-section">
            <h1>School Directory</h1>
            <p>Discover and explore schools in your area</p>
          </div>
          
          <button
            className="add-school-btn"
            onClick={() => navigate('/add-school')}
          >
            <span>+</span>
            Add New School
          </button>
        </div>
      </div>

      <div className="schools-content">
        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search schools by name, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Results Count */}
        {!loading && (
          <div className="results-info">
            <p>
              {filteredSchools.length === 0 ? 'No schools found' : 
               `Showing ${filteredSchools.length} ${filteredSchools.length === 1 ? 'school' : 'schools'}`}
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
        )}

        {/* Schools Grid */}
        <div className="schools-grid">
          {loading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <LoadingSkeleton key={index} />
            ))
          ) : filteredSchools.length > 0 ? (
            // School cards
            filteredSchools.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))
          ) : (
            // Empty state
            <div className="empty-state">
              <div className="empty-icon">🏫</div>
              <h3>
                {searchTerm ? 'No schools found' : 'No schools yet'}
              </h3>
              <p>
                {searchTerm 
                  ? 'Try adjusting your search terms' 
                  : 'Get started by adding the first school to the directory'
                }
              </p>
              {!searchTerm && (
                <button
                  className="add-first-school-btn"
                  onClick={() => navigate('/add-school')}
                >
                  <span>+</span>
                  Add First School
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="schools-footer">
          <p>School Management System - Built with React and Express.js</p>
        </div>
      </div>
    </div>
  );
};

export default ShowSchools;