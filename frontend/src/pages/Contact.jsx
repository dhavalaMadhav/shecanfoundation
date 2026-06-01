import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { Upload, FileText, Mail, Phone, MapPin, X, ArrowRight } from 'lucide-react';
import API from '../services/api';
import Spinner from '../components/UI/Spinner';

// Schema validation using Zod
const volunteerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Phone number must be at least 8 digits').regex(/^[+0-9\s-]+$/, 'Invalid phone number format'),
  city: z.string().min(2, 'City name is required'),
  interestArea: z.string().min(1, 'Please select an area of interest'),
  message: z.string().min(10, 'Message must explain your interest (minimum 10 characters)')
});

const Contact = () => {
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      interestArea: '',
    }
  });

  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const validateAndSetFile = (file) => {
    if (!file) return;

    const allowedExtensions = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    const validExtensions = ['.pdf', '.doc', '.docx'];

    if (!allowedExtensions.includes(file.type) && !validExtensions.includes(fileExtension)) {
      toast.error('File type blocked: Only PDF, DOC, and DOCX are allowed.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size blocked: Maximum resume size is 5MB.');
      return;
    }

    setResumeFile(file);
    toast.success(`Attached file: ${file.name}`);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast.success('File cleared.');
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    if (resumeFile) {
      formData.append('resume', resumeFile);
    }

    try {
      const response = await API.post('/submissions', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        toast.success('Form successfully registered.', {
          duration: 4000,
          icon: '✉️'
        });
        
        reset();
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch (error) {
      const serverMessage = error.response?.data?.message || 'An error occurred during submission. Please try again.';
      toast.error(serverMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* HEADER */}
      <section className="section-pad">
        <div className="max-container" style={{ textAlign: 'center' }}>
          <span className="text-caption" style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)' }}>
            Apply
          </span>
          <h1 className="text-hero" style={{ marginTop: '24px', marginBottom: '24px' }}>
            Volunteer Registry
          </h1>
          <p className="text-body" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '16px' }}>
            Collaborate, instruct, or support our cohorts. Register below, and our coordination team will reach out.
          </p>
        </div>
      </section>

      {/* DUAL COLUMNS */}
      <section className="max-container" style={{ paddingBottom: '120px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'start'
          }}
        >
          {/* LEFT SIDE: PARTICULARS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)' }}>
              <h3 className="text-card" style={{ marginBottom: '20px' }}>
                Operational Support
              </h3>
              <p className="text-body" style={{ marginBottom: '32px', margin: 0 }}>
                We pairing industry expertise with active cohorts. Once your registration resolves, our team will coordinate dates to link you to mentorship panels.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '24px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', flexShrink: 0 }}>
                    <Mail size={15} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>Coordinating Email</h4>
                    <p className="text-body" style={{ fontSize: '13px', margin: 0 }}>volunteer@shecanfoundation.org</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', flexShrink: 0 }}>
                    <Phone size={15} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>Inquiries line</h4>
                    <p className="text-body" style={{ fontSize: '13px', margin: 0 }}>+91 98765 43210 (Mon-Sat, 9AM-6PM)</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', flexShrink: 0 }}>
                    <MapPin size={15} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>Office headquarters</h4>
                    <p className="text-body" style={{ fontSize: '13px', margin: 0 }}>12, Empowerment Boulevard, Tech District, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>Response Systems</h4>
              <p className="text-body" style={{ margin: '6px 0 0 0', lineHeight: 1.5, fontSize: '13px' }}>
                Our automated mail transport compiles reference links and dispatches volunteer specifications immediately on submittal.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: REGISTRATION FORM */}
          <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)' }}>
            <h3 className="text-card" style={{ marginBottom: '24px' }}>
              Registration Details
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Name */}
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. Priyanka Sen"
                  className="input-glass"
                  disabled={isSubmitting}
                  {...register('name')}
                />
                {errors.name && <span className="form-error">{errors.name.message}</span>}
              </div>

              {/* Email & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="e.g. priyanka@example.com"
                    className="input-glass"
                    disabled={isSubmitting}
                    {...register('email')}
                  />
                  {errors.email && <span className="form-error">{errors.email.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone *</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="e.g. +91 9876543210"
                    className="input-glass"
                    disabled={isSubmitting}
                    {...register('phone')}
                  />
                  {errors.phone && <span className="form-error">{errors.phone.message}</span>}
                </div>
              </div>

              {/* City & Program Selection */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="city">City Coordinates *</label>
                  <input
                    id="city"
                    type="text"
                    placeholder="e.g. Bangalore"
                    className="input-glass"
                    disabled={isSubmitting}
                    {...register('city')}
                  />
                  {errors.city && <span className="form-error">{errors.city.message}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="interestArea">Interest Initiative *</label>
                  <select
                    id="interestArea"
                    className="input-glass"
                    style={{ appearance: 'none', background: 'var(--bg-secondary)' }}
                    disabled={isSubmitting}
                    {...register('interestArea')}
                  >
                    <option value="" disabled>-- Choose Track --</option>
                    <option value="CodeShe Mentor">CodeShe Tech Mentor</option>
                    <option value="SpeakUp Trainer">SpeakUp Corporate Trainer</option>
                    <option value="STEM Instructor">STEM School Instructor</option>
                    <option value="Career Advisor">Career Advisor</option>
                    <option value="Operations Help">Operations Operations Help</option>
                  </select>
                  {errors.interestArea && <span className="form-error">{errors.interestArea.message}</span>}
                </div>
              </div>

              {/* Message */}
              <div className="form-group">
                <label className="form-label" htmlFor="message">Volunteer Objective / Message *</label>
                <textarea
                  id="message"
                  placeholder="Outline your technical expertise and how you wish to coordinate..."
                  rows={4}
                  className="input-glass"
                  style={{ resize: 'vertical' }}
                  disabled={isSubmitting}
                  {...register('message')}
                />
                {errors.message && <span className="form-error">{errors.message.message}</span>}
              </div>

              {/* Resume File Upload */}
              <div className="form-group">
                <label className="form-label">Attach Document (Optional)</label>
                
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => !isSubmitting && fileInputRef.current?.click()}
                  style={{
                    border: `1px dashed ${isDragActive ? '#FFFFFF' : 'var(--border-color)'}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '24px 16px',
                    textAlign: 'center',
                    background: isDragActive ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.005)',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    accept=".pdf,.doc,.docx"
                    disabled={isSubmitting}
                  />

                  {resumeFile ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <FileText size={24} style={{ color: '#FFFFFF' }} />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF', wordBreak: 'break-all' }}>
                        {resumeFile.name}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                        {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                      <button
                        onClick={handleRemoveFile}
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid var(--border-color)',
                          color: '#FFFFFF',
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '11px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginTop: '5px'
                        }}
                      >
                        <X size={10} /> Clear File
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <Upload size={20} style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {isDragActive ? 'Release document!' : 'Drag & drop file here, or click to search'}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        PDF, DOC, DOCX extensions. Max Size: 5MB
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* White primary submit button */}
              <button
                type="submit"
                className="btn-glass-primary"
                style={{ width: '100%', height: '52px', marginTop: '10px' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Spinner size="small" color="white" /> Registering...
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Register Application <ArrowRight size={16} />
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
