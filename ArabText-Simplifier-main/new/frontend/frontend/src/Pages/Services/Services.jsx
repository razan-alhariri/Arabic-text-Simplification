import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = () => {
    if (!text.trim()) {
      setError('يرجى إدخال نص للتحليل.');
      return;
    }

    setError('');
    setIsLoadingAnalysis(true);

    fetch('http://127.0.0.1:5000/api/readability', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          // الانتقال إلى صفحة التحليل مع تمرير بيانات التحليل
          navigate('/analysis', { state: { analysisResult: data } }); // تغيير المسار هنا
        }
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
      })
      .finally(() => setIsLoadingAnalysis(false));
  };

  return (
    <div className='private'>
      <h2 style={{ color: 'white' }}>المبسط الذكي</h2>
      <textarea
        placeholder="أدخل نصاً هنا"
        value={text}
        onChange={handleChange}
        dir="auto"
        style={{
          padding: '10px',
          margin: '10px 0',
          width: '300px',
          height: '300px',
          boxSizing: 'border-box',
          fontSize: '16px',
          lineHeight: '1.5',
          resize: 'none'
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          padding: '10px 20px',
          marginTop: '10px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '5px'
        }}
        aria-busy={isLoadingAnalysis}
        disabled={isLoadingAnalysis}
      >
        {isLoadingAnalysis ? 'جاري الإرسال...' : 'إرسال'}
      </button>

      {error && (
        <div style={{ marginTop: '20px', color: 'red' }}>
          <h3>خطأ:</h3>
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default Services;
