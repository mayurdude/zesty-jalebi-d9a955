import React, { useState } from 'react';

export default function ResumeBuilder() {
  const [theme, setTheme] = useState('modern');
  const [activeTab, setActiveTab] = useState('form');
  const [expandedSections, setExpandedSections] = useState({
    personal: true,
    experience: true,
    education: true,
    skills: true
  });

  const [data, setData] = useState({
    fullName: 'Alexandra Morgan',
    title: 'Product Strategy & Design',
    email: 'alexandra.morgan@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary: 'Visionary product leader with 6+ years driving innovation across fintech and consumer platforms.',
    experience: [
      {
        id: 1,
        company: 'Momentum AI',
        position: 'Senior Product Manager',
        duration: '2023 - Present',
        details: '• Led platform redesign increasing user retention by 45%\n• Managed $3.2M quarterly budget'
      }
    ],
    education: [
      {
        id: 1,
        school: 'Stanford University',
        degree: 'MBA, Graduate School of Business',
        year: '2020',
        details: 'GMAT: 750'
      }
    ],
    skills: ['Product Strategy', 'User Research', 'Data Analytics', 'Figma', 'SQL', 'Leadership']
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const updateExperience = (id, field, value) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addExperience = () => {
    const newId = Math.max(...data.experience.map(e => e.id), 0) + 1;
    setData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: newId,
        company: '',
        position: '',
        duration: '',
        details: ''
      }]
    }));
  };

  const removeExperience = (id) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const updateEducation = (id, field, value) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addEducation = () => {
    const newId = Math.max(...data.education.map(e => e.id), 0) + 1;
    setData(prev => ({
      ...prev,
      education: [...prev.education, {
        id: newId,
        school: '',
        degree: '',
        year: '',
        details: ''
      }]
    }));
  };

  const removeEducation = (id) => {
    setData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const updateSkills = (value) => {
    setData(prev => ({
      ...prev,
      skills: value.split(',').map(s => s.trim()).filter(Boolean)
    }));
  };

  const analyzeResume = async () => {
    setAnalyzing(true);
    try {
      const resumeText = `
Name: ${data.fullName}
Title: ${data.title}
Email: ${data.email}
Phone: ${data.phone}
Location: ${data.location}
Summary: ${data.summary}

EXPERIENCE:
${data.experience.map(exp => `${exp.position} at ${exp.company} (${exp.duration})\n${exp.details}`).join('\n\n')}

EDUCATION:
${data.education.map(edu => `${edu.degree} from ${edu.school} (${edu.year})\n${edu.details}`).join('\n\n')}

SKILLS: ${data.skills.join(', ')}
`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1200,
          messages: [
            {
              role: "user",
              content: `You are an expert career coach and resume reviewer. Analyze this resume and provide specific, actionable feedback.

Format your response as:

STRENGTHS
- [strength 1]
- [strength 2]

IMPROVEMENTS NEEDED
- [improvement 1]
- [improvement 2]

ATS COMPATIBILITY SCORE
[score]/10

QUICK WINS (Top 3)
1. [action]
2. [action]
3. [action]

SAMPLE IMPACT STATEMENT
[rewrite one achievement for maximum impact]

Resume:
${resumeText}`
            }
          ],
        })
      });

      const responseData = await response.json();
      const analysisText = responseData.content.map(c => c.text || '').join('');
      setAnalysis(analysisText);
      setShowAnalysis(true);
    } catch (error) {
      setAnalysis('Error analyzing resume. Please try again.');
      setShowAnalysis(true);
    }
    setAnalyzing(false);
  };

  // MODERN STYLES
  const modernBg = 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f1728 100%)';
  const modernAccent = '#3b82f6';
  const modernText = '#e2e8f0';

  // CLASSIC STYLES
  const classicBg = '#f5f5f5';
  const classicAccent = '#000000';
  const classicText = '#000000';

  const isModeClassic = theme === 'classic';
  const bgColor = isModeClassic ? classicBg : modernBg;
  const accentColor = isModeClassic ? classicAccent : modernAccent;
  const textColor = isModeClassic ? classicText : modernText;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      background: bgColor,
      fontFamily: isModeClassic ? '"Georgia", serif' : '"Segoe UI", system-ui, sans-serif',
      color: textColor
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        input, textarea {
          font-family: inherit;
          font-size: 14px;
        }
        input:focus, textarea:focus {
          outline: none;
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb {
          background: ${isModeClassic ? '#999' : 'rgba(59, 130, 246, 0.5)'};
          border-radius: 4px;
        }
      `}</style>

      {/* HEADER */}
      <div style={{
        padding: '1.5rem 2rem',
        background: isModeClassic ? '#ffffff' : 'rgba(15, 23, 42, 0.95)',
        borderBottom: isModeClassic ? '2px solid #000' : '1px solid rgba(148, 163, 184, 0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '24px',
          fontWeight: isModeClassic ? '700' : '600',
          letterSpacing: isModeClassic ? '2px' : '0px',
          textTransform: isModeClassic ? 'uppercase' : 'none'
        }}>
          {isModeClassic ? 'Resume Builder' : '✨ Resume Studio'}
        </h1>

        {/* THEME TOGGLE */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setTheme('modern')}
            style={{
              padding: '8px 16px',
              background: theme === 'modern' ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
              border: theme === 'modern' ? '1px solid #3b82f6' : `1px solid ${isModeClassic ? '#999' : 'rgba(148, 163, 184, 0.3)'}`,
              borderRadius: '6px',
              color: theme === 'modern' ? '#3b82f6' : isModeClassic ? '#666' : 'rgba(148, 163, 184, 0.8)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              fontFamily: 'system-ui'
            }}
          >
            Modern
          </button>
          <button
            onClick={() => setTheme('classic')}
            style={{
              padding: '8px 16px',
              background: theme === 'classic' ? '#fff' : 'transparent',
              border: theme === 'classic' ? '1px solid #000' : '1px solid #999',
              color: theme === 'classic' ? '#000' : '#999',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '700',
              fontFamily: '"Georgia", serif',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            Classic
          </button>
        </div>
      </div>

      {/* TAB BUTTONS */}
      <div style={{
        padding: '1rem 2rem',
        background: isModeClassic ? '#f5f5f5' : 'rgba(15, 23, 42, 0.8)',
        display: 'flex',
        gap: '12px',
        borderBottom: isModeClassic ? '1px solid #ddd' : '1px solid rgba(148, 163, 184, 0.2)'
      }}>
        <button
          onClick={() => setActiveTab('form')}
          style={{
            padding: '10px 20px',
            background: activeTab === 'form' 
              ? (isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.3)')
              : 'transparent',
            border: activeTab === 'form'
              ? `1px solid ${isModeClassic ? '#000' : '#3b82f6'}`
              : `1px solid ${isModeClassic ? '#999' : 'rgba(148, 163, 184, 0.3)'}`,
            color: activeTab === 'form' ? (isModeClassic ? '#000' : '#3b82f6') : '#999',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: isModeClassic ? '700' : '600',
            fontFamily: 'inherit',
            letterSpacing: isModeClassic ? '1px' : '0px',
            textTransform: isModeClassic ? 'uppercase' : 'none',
            borderRadius: isModeClassic ? '0px' : '6px'
          }}
        >
          {isModeClassic ? 'Edit Form' : '✏️ Edit'}
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          style={{
            padding: '10px 20px',
            background: activeTab === 'preview'
              ? (isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.3)')
              : 'transparent',
            border: activeTab === 'preview'
              ? `1px solid ${isModeClassic ? '#000' : '#3b82f6'}`
              : `1px solid ${isModeClassic ? '#999' : 'rgba(148, 163, 184, 0.3)'}`,
            color: activeTab === 'preview' ? (isModeClassic ? '#000' : '#3b82f6') : '#999',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: isModeClassic ? '700' : '600',
            fontFamily: 'inherit',
            letterSpacing: isModeClassic ? '1px' : '0px',
            textTransform: isModeClassic ? 'uppercase' : 'none',
            borderRadius: isModeClassic ? '0px' : '6px'
          }}
        >
          {isModeClassic ? 'View Resume' : '👁️ Preview'}
        </button>
      </div>

      {/* CONTENT AREA */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '2rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: activeTab === 'form' ? 'flex-start' : 'center'
      }}>
        {activeTab === 'form' ? (
          // FORM TAB
          <div style={{ width: '100%', maxWidth: '700px' }}>
            {/* PERSONAL INFO */}
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                onClick={() => toggleSection('personal')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.15)',
                  border: isModeClassic ? '1px solid #999' : '1px solid rgba(59, 130, 246, 0.3)',
                  color: textColor,
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isModeClassic ? '700' : '600',
                  fontFamily: 'inherit',
                  textTransform: isModeClassic ? 'uppercase' : 'none',
                  letterSpacing: isModeClassic ? '1px' : '0px',
                  borderRadius: isModeClassic ? '0px' : '8px',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{isModeClassic ? 'CONTACT INFORMATION' : '👤 Personal Info'}</span>
                <span>{expandedSections.personal ? '−' : '+'}</span>
              </button>

              {expandedSections.personal && (
                <div style={{ padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={data.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Professional Title"
                    value={data.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={data.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={data.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  />
                  <textarea
                    placeholder="Professional Summary"
                    value={data.summary}
                    onChange={(e) => updateField('summary', e.target.value)}
                    style={{
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px',
                      minHeight: '80px',
                      resize: 'vertical'
                    }}
                  />
                </div>
              )}
            </div>

            {/* EXPERIENCE */}
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                onClick={() => toggleSection('experience')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.15)',
                  border: isModeClassic ? '1px solid #999' : '1px solid rgba(59, 130, 246, 0.3)',
                  color: textColor,
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isModeClassic ? '700' : '600',
                  fontFamily: 'inherit',
                  textTransform: isModeClassic ? 'uppercase' : 'none',
                  letterSpacing: isModeClassic ? '1px' : '0px',
                  borderRadius: isModeClassic ? '0px' : '8px',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{isModeClassic ? 'PROFESSIONAL EXPERIENCE' : '💼 Experience'}</span>
                <span>{expandedSections.experience ? '−' : '+'}</span>
              </button>

              {expandedSections.experience && (
                <div style={{ padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {data.experience.map((exp) => (
                    <div
                      key={exp.id}
                      style={{
                        padding: '12px',
                        background: isModeClassic ? '#f9f9f9' : 'rgba(30, 41, 59, 0.6)',
                        border: isModeClassic ? '1px solid #ddd' : '1px solid rgba(148, 163, 184, 0.2)',
                        borderRadius: isModeClassic ? '0px' : '8px'
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Position"
                        value={exp.position}
                        onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Duration"
                        value={exp.duration}
                        onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <textarea
                        placeholder="Achievements"
                        value={exp.details}
                        onChange={(e) => updateExperience(exp.id, 'details', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          minHeight: '50px',
                          fontFamily: 'inherit',
                          resize: 'vertical'
                        }}
                      />
                      <button
                        onClick={() => removeExperience(exp.id)}
                        style={{
                          padding: '6px 12px',
                          fontSize: '12px',
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          color: isModeClassic ? '#cc0000' : '#fca5a5',
                          cursor: 'pointer',
                          fontFamily: 'inherit'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addExperience}
                    style={{
                      padding: '10px',
                      fontSize: '13px',
                      background: isModeClassic ? '#fff' : 'transparent',
                      border: isModeClassic ? '1px solid #999' : '2px dashed rgba(59, 130, 246, 0.5)',
                      color: isModeClassic ? '#000' : '#3b82f6',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontFamily: 'inherit',
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  >
                    + Add Experience
                  </button>
                </div>
              )}
            </div>

            {/* EDUCATION */}
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                onClick={() => toggleSection('education')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.15)',
                  border: isModeClassic ? '1px solid #999' : '1px solid rgba(59, 130, 246, 0.3)',
                  color: textColor,
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isModeClassic ? '700' : '600',
                  fontFamily: 'inherit',
                  textTransform: isModeClassic ? 'uppercase' : 'none',
                  letterSpacing: isModeClassic ? '1px' : '0px',
                  borderRadius: isModeClassic ? '0px' : '8px',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{isModeClassic ? 'EDUCATION' : '🎓 Education'}</span>
                <span>{expandedSections.education ? '−' : '+'}</span>
              </button>

              {expandedSections.education && (
                <div style={{ padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {data.education.map((edu) => (
                    <div
                      key={edu.id}
                      style={{
                        padding: '12px',
                        background: isModeClassic ? '#f9f9f9' : 'rgba(30, 41, 59, 0.6)',
                        border: isModeClassic ? '1px solid #ddd' : '1px solid rgba(148, 163, 184, 0.2)',
                        borderRadius: isModeClassic ? '0px' : '8px'
                      }}
                    >
                      <input
                        type="text"
                        placeholder="School"
                        value={edu.school}
                        onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={edu.year}
                        onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          fontFamily: 'inherit'
                        }}
                      />
                      <textarea
                        placeholder="Details"
                        value={edu.details}
                        onChange={(e) => updateEducation(edu.id, 'details', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginBottom: '8px',
                          background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                          border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                          color: textColor,
                          borderRadius: isModeClassic ? '0px' : '6px',
                          minHeight: '40px',
                          fontFamily: 'inherit',
                          resize: 'vertical'
                        }}
                      />
                      <button
                        onClick={() => removeEducation(edu.id)}
                        style={{
                          padding: '6px 12px',
                          fontSize: '12px',
                          background: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          color: isModeClassic ? '#cc0000' : '#fca5a5',
                          cursor: 'pointer',
                          fontFamily: 'inherit'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addEducation}
                    style={{
                      padding: '10px',
                      fontSize: '13px',
                      background: isModeClassic ? '#fff' : 'transparent',
                      border: isModeClassic ? '1px solid #999' : '2px dashed rgba(59, 130, 246, 0.5)',
                      color: isModeClassic ? '#000' : '#3b82f6',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontFamily: 'inherit',
                      borderRadius: isModeClassic ? '0px' : '6px'
                    }}
                  >
                    + Add Education
                  </button>
                </div>
              )}
            </div>

            {/* SKILLS */}
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                onClick={() => toggleSection('skills')}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: isModeClassic ? '#fff' : 'rgba(59, 130, 246, 0.15)',
                  border: isModeClassic ? '1px solid #999' : '1px solid rgba(59, 130, 246, 0.3)',
                  color: textColor,
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isModeClassic ? '700' : '600',
                  fontFamily: 'inherit',
                  textTransform: isModeClassic ? 'uppercase' : 'none',
                  letterSpacing: isModeClassic ? '1px' : '0px',
                  borderRadius: isModeClassic ? '0px' : '8px',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{isModeClassic ? 'SKILLS' : '⚡ Skills'}</span>
                <span>{expandedSections.skills ? '−' : '+'}</span>
              </button>

              {expandedSections.skills && (
                <div style={{ padding: '12px 0' }}>
                  <textarea
                    placeholder="Enter skills separated by commas"
                    value={data.skills.join(', ')}
                    onChange={(e) => updateSkills(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: isModeClassic ? '#fff' : 'rgba(30, 41, 59, 0.6)',
                      border: isModeClassic ? '1px solid #999' : '1px solid rgba(148, 163, 184, 0.3)',
                      color: textColor,
                      borderRadius: isModeClassic ? '0px' : '6px',
                      minHeight: '80px',
                      fontFamily: 'inherit',
                      resize: 'vertical'
                    }}
                  />
                </div>
              )}
            </div>

            {/* AI ANALYSIS BUTTON */}
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                onClick={analyzeResume}
                disabled={analyzing}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: isModeClassic ? '#000' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.8) 0%, rgba(6, 182, 212, 0.6) 100%)',
                  border: isModeClassic ? '1px solid #000' : '1px solid rgba(59, 130, 246, 0.5)',
                  color: isModeClassic ? '#fff' : '#e2e8f0',
                  cursor: analyzing ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: isModeClassic ? '700' : '600',
                  fontFamily: 'inherit',
                  textTransform: isModeClassic ? 'uppercase' : 'none',
                  letterSpacing: isModeClassic ? '1px' : '0px',
                  borderRadius: isModeClassic ? '0px' : '8px',
                  opacity: analyzing ? 0.7 : 1,
                  transition: 'all 0.3s ease'
                }}
              >
                {analyzing ? '⏳ Analyzing...' : '✨ AI Analysis'}
              </button>
            </div>

            {/* ANALYSIS RESULTS */}
            {showAnalysis && analysis && (
              <div style={{
                padding: '16px',
                background: isModeClassic ? '#f9f9f9' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)',
                border: isModeClassic ? '2px solid #000' : '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: isModeClassic ? '0px' : '8px',
                color: isModeClassic ? '#000' : '#cbd5e1',
                fontSize: '13px',
                lineHeight: '1.8',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                maxHeight: '400px',
                overflowY: 'auto',
                fontFamily: 'inherit',
                marginBottom: '1rem'
              }}>
                {analysis}
              </div>
            )}
          </div>
        ) : (
          // PREVIEW TAB
          <div
            id="resume-preview"
            style={{
              width: '100%',
              maxWidth: '700px',
              background: isModeClassic ? '#ffffff' : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              padding: '3rem',
              borderRadius: isModeClassic ? '0px' : '12px',
              boxShadow: isModeClassic ? '0 2px 4px rgba(0,0,0,0.1)' : '0 20px 60px rgba(0,0,0,0.3)',
              fontFamily: isModeClassic ? '"Georgia", serif' : 'system-ui, sans-serif',
              lineHeight: '1.8',
              color: '#000'
            }}
          >
            {/* RESUME HEADER */}
            <div style={{
              marginBottom: '1.5rem',
              textAlign: 'center',
              borderBottom: isModeClassic ? '3px solid #000' : '2px solid rgba(59, 130, 246, 0.2)',
              paddingBottom: '1rem'
            }}>
              <h1 style={{
                margin: '0 0 0.25rem',
                fontSize: isModeClassic ? '26px' : '32px',
                fontWeight: '700',
                letterSpacing: isModeClassic ? '2px' : '-0.5px',
                textTransform: isModeClassic ? 'uppercase' : 'none'
              }}>
                {data.fullName}
              </h1>
              {data.title && (
                <p style={{
                  margin: '0.25rem 0',
                  fontSize: '13px',
                  fontWeight: isModeClassic ? '700' : '600',
                  letterSpacing: isModeClassic ? '2px' : '0.5px',
                  color: isModeClassic ? '#000' : '#3b82f6',
                  textTransform: isModeClassic ? 'uppercase' : 'none'
                }}>
                  {data.title}
                </p>
              )}
              <div style={{
                fontSize: '12px',
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                color: '#666'
              }}>
                <span>{data.email}</span>
                <span>•</span>
                <span>{data.phone}</span>
                <span>•</span>
                <span>{data.location}</span>
              </div>
            </div>

            {/* SUMMARY */}
            {data.summary && (
              <div style={{ marginBottom: '1.5rem', fontSize: '13px', lineHeight: '1.7', fontStyle: isModeClassic ? 'normal' : 'italic' }}>
                {data.summary}
              </div>
            )}

            {/* EXPERIENCE */}
            {data.experience.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  margin: '0 0 0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: isModeClassic ? '2px' : '1px',
                  paddingBottom: '0.5rem',
                  borderBottom: '2px solid #000'
                }}>
                  Experience
                </h2>
                {data.experience.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: '700' }}>{exp.position}</span>
                      <span style={{ fontSize: '12px', color: '#666' }}>{exp.duration}</span>
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: isModeClassic ? '#000' : '#3b82f6', marginBottom: '0.25rem' }}>
                      {exp.company}
                    </div>
                    <p style={{ fontSize: '12px', margin: '0.25rem 0 0', whiteSpace: 'pre-line', color: '#333' }}>
                      {exp.details}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* EDUCATION */}
            {data.education.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  margin: '0 0 0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: isModeClassic ? '2px' : '1px',
                  paddingBottom: '0.5rem',
                  borderBottom: '2px solid #000'
                }}>
                  Education
                </h2>
                {data.education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: '700' }}>{edu.degree}</span>
                      <span style={{ fontSize: '12px', color: '#666' }}>{edu.year}</span>
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: isModeClassic ? '#000' : '#3b82f6' }}>
                      {edu.school}
                    </div>
                    {edu.details && <p style={{ fontSize: '12px', margin: '0.25rem 0 0', color: '#333' }}>{edu.details}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* SKILLS */}
            {data.skills.length > 0 && (
              <div>
                <h2 style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  margin: '0 0 0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: isModeClassic ? '2px' : '1px',
                  paddingBottom: '0.5rem',
                  borderBottom: '2px solid #000'
                }}>
                  Skills
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {data.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '12px',
                        padding: isModeClassic ? '3px 6px' : '6px 12px',
                        background: isModeClassic ? 'transparent' : 'rgba(59, 130, 246, 0.1)',
                        border: isModeClassic ? 'none' : '1px solid rgba(59, 130, 246, 0.3)',
                        borderRadius: isModeClassic ? '0px' : '6px',
                        fontWeight: isModeClassic ? '400' : '600'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}