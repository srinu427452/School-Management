import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { schoolsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './AddSchool.css';

const schoolSchema = z.object({
  name: z.string().min(2, 'School name must be at least 2 characters'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  contact: z.string().regex(/^\d{10,15}$/, 'Contact must be 10-15 digits'),
  email_id: z.string().email('Please enter a valid email address'),
});

const AddSchool = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm({
    resolver: zodResolver(schoolSchema),
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      const schoolData = {
        ...data,
        image: imageFile,
      };

      const result = await schoolsAPI.create(schoolData);
      
      if (result.success) {
        alert('School added successfully!');
        reset();
        setImageFile(null);
        setImagePreview(null);
        navigate('/schools');
      }
    } catch (error) {
      console.error('Submit error:', error);
      
      if (error.errors) {
        // Handle validation errors from backend
        error.errors.forEach(err => {
          setError(err.path, { message: err.msg });
        });
      } else {
        alert(error.error || 'An error occurred while adding the school');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-school-container">
      <div className="add-school-wrapper">
        <div className="header">
          <button 
            className="back-btn"
            onClick={() => navigate('/schools')}
          >
            ← Back to Schools
          </button>
          
          <h1>Add New School</h1>
          <p>Fill in the details to add a new school to the database</p>
        </div>

        <div className="form-card">
          <form onSubmit={handleSubmit(onSubmit)} className="school-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">School Name *</label>
                <input
                  id="name"
                  {...register('name')}
                  placeholder="Enter school name"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && (
                  <span className="error-message">{errors.name.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email_id">Email Address *</label>
                <input
                  id="email_id"
                  type="email"
                  {...register('email_id')}
                  placeholder="school@example.com"
                  className={errors.email_id ? 'error' : ''}
                />
                {errors.email_id && (
                  <span className="error-message">{errors.email_id.message}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                {...register('address')}
                placeholder="Enter complete address"
                className={errors.address ? 'error' : ''}
                rows={3}
              />
              {errors.address && (
                <span className="error-message">{errors.address.message}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  id="city"
                  {...register('city')}
                  placeholder="Enter city"
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && (
                  <span className="error-message">{errors.city.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  id="state"
                  {...register('state')}
                  placeholder="Enter state"
                  className={errors.state ? 'error' : ''}
                />
                {errors.state && (
                  <span className="error-message">{errors.state.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact">Contact Number *</label>
                <input
                  id="contact"
                  {...register('contact')}
                  placeholder="1234567890"
                  className={errors.contact ? 'error' : ''}
                />
                {errors.contact && (
                  <span className="error-message">{errors.contact.message}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="image">School Image</label>
              <div className="image-upload">
                {imagePreview ? (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Preview" />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <div className="upload-area">
                    <div className="upload-icon">📷</div>
                    <div>
                      <label htmlFor="image" className="upload-label">
                        Click to upload image
                      </label>
                      <p>PNG, JPG up to 5MB</p>
                    </div>
                  </div>
                )}
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding School...' : 'Add School'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSchool;