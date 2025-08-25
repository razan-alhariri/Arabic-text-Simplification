/*import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Analysis.css';

const Analysis = () => {
  const location = useLocation();
  const { analysisResult } = location.state || {};

  const [simplifiedText, setSimplifiedText] = useState('');
  const [grammaticallySimplifiedText, setGrammaticallySimplifiedText] = useState('');
  const [simplificationLevel, setSimplificationLevel] = useState('2');
  const [error, setError] = useState('');
  const [isLoadingSimplification, setIsLoadingSimplification] = useState(false);
  const [isLoadingGrammarSimplification, setIsLoadingGrammarSimplification] = useState(false);

  const getColor = (value) => {
    const darkness = Math.min(255, Math.floor(value * 50));
    return `rgb(${darkness}, 0, 0)`;
  };

  const handleLevelChange = (e) => {
    setSimplificationLevel(e.target.value);
  };

  const handleSimplificationSubmit = () => {
    if (!analysisResult || !analysisResult.readability) {
      setError('يرجى أولاً الحصول على نتيجة التحليل.');
      return;
    }

    const fullText = analysisResult.readability.map(wordObj => wordObj[0]).join(' ');

    setError('');
    setIsLoadingSimplification(true);

    fetch('http://127.0.0.1:5000/api/simplify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: fullText,
        level: simplificationLevel,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          setSimplifiedText(data.simplified_text);
        }
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
      })
      .finally(() => setIsLoadingSimplification(false));
  };

  const handleGrammarSimplificationSubmit = () => {
    if (!simplifiedText.trim()) {
      setError('يرجى أولاً تبسيط النص.');
      return;
    }

    setError('');
    setIsLoadingGrammarSimplification(true);

    fetch('http://127.0.0.1:5000/api/grammar-simplify', { // فرضية أن الـ API متوفرة هنا
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: simplifiedText,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          setGrammaticallySimplifiedText(data.simplified_text);  // تعديل المفتاح هنا
        }
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
      })
      .finally(() => setIsLoadingGrammarSimplification(false));
  };

  return (
    <div className="result-page">
      <h2>نتيجة التحليل</h2>
      {analysisResult && analysisResult.readability ? (
        <div>
          <div className="analysis-result">
            {analysisResult.readability.map((wordObj, index) => (
              <span
                key={index}
                style={{
                  color: getColor(wordObj[1]),
                  marginRight: '5px',
                }}
              >
                {wordObj[0]}
              </span>
            ))}
          </div>

          <select
            value={simplificationLevel}
            onChange={handleLevelChange}
          >
            <option value="1">تمهيدي</option>
            <option value="2">سهل</option>
            <option value="3">متوسط</option>
            <option value="4">متقدم</option>
            <option value="5">احترافي</option>
          </select>
          
          <button
            onClick={handleSimplificationSubmit}
            disabled={isLoadingSimplification}
          >
            {isLoadingSimplification ? 'جاري التبسيط...' : 'تبسيط النص'}
          </button>

          {error && (
            <div className="error">
              <h3>خطأ:</h3>
              <p>{error}</p>
            </div>
          )}

          {simplifiedText && (
            <div className="success">
              <h3>النص المبسط:</h3>
              <textarea
                value={simplifiedText}
                readOnly
                dir="auto"
              />
            </div>
          )}

          {simplifiedText && (
            <button
              onClick={handleGrammarSimplificationSubmit}
              disabled={isLoadingGrammarSimplification}
              style={{ marginTop: '10px' }}
            >
              {isLoadingGrammarSimplification ? 'جاري التبسيط النحوي...' : 'تبسيط النص نحوياً'}
            </button>
          )}

          {grammaticallySimplifiedText && (
            <div className="success">
              <h3>النص المبسط نحوياً:</h3>
              <textarea
                value={grammaticallySimplifiedText}
                readOnly
                dir="auto"
              />
            </div>
          )}
        </div>
      ) : (
        <p>لا توجد بيانات لعرضها. يرجى العودة إلى الصفحة السابقة وإعادة المحاولة.</p>
      )}
    </div>
  );
};

export default Analysis;*/
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Analysis.css';

const Analysis = () => {
  const location = useLocation();
  const { analysisResult } = location.state || {};

  const [simplifiedText, setSimplifiedText] = useState('');
  const [grammaticallySimplifiedText, setGrammaticallySimplifiedText] = useState('');
  const [simplificationLevel, setSimplificationLevel] = useState('2');
  const [error, setError] = useState('');
  const [isLoadingSimplification, setIsLoadingSimplification] = useState(false);
  const [isLoadingGrammarSimplification, setIsLoadingGrammarSimplification] = useState(false);

  // Function to determine the highlight color based on readability level
  const getHighlightColor = (value) => {
    const darkness = Math.min(255, Math.floor(value * 50));
    return `rgba(0, 0, 255, ${darkness / 255})`;
  };

  const handleLevelChange = (e) => {
    setSimplificationLevel(e.target.value);
  };

  const handleSimplificationSubmit = () => {
    if (!analysisResult || !analysisResult.readability) {
      setError('يرجى أولاً الحصول على نتيجة التحليل.');
      return;
    }

    const fullText = analysisResult.readability.map(wordObj => wordObj[0]).join(' ');

    setError('');
    setIsLoadingSimplification(true);

    fetch('http://127.0.0.1:5000/api/simplify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: fullText,
        level: simplificationLevel,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          setSimplifiedText(data.simplified_text);
        }
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
      })
      .finally(() => setIsLoadingSimplification(false));
  };

  const handleGrammarSimplificationSubmit = () => {
    if (!simplifiedText.trim()) {
      setError('يرجى أولاً تبسيط النص.');
      return;
    }

    setError('');
    setIsLoadingGrammarSimplification(true);

    fetch('http://127.0.0.1:5000/api/grammar-simplify', { 
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: simplifiedText,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
        } else {
          setGrammaticallySimplifiedText(data.simplified_text);
        }
      })
      .catch(() => {
        setError('حدث خطأ أثناء الاتصال بالخادم.');
      })
      .finally(() => setIsLoadingGrammarSimplification(false));
  };

  return (
    <div className="result-page">
      <h2>نتيجة التحليل</h2>
      {analysisResult && analysisResult.readability ? (
        <div>
          <div className="analysis-result">
            {analysisResult.readability.map((wordObj, index) => (
              <span
                key={index}
                style={{
                  backgroundColor: getHighlightColor(wordObj[1]),
                  marginRight: '5px',
                  padding: '0 2px',
                  borderRadius: '3px'
                }}
              >
                {wordObj[0]}
              </span>
            ))}
          </div>

          <select
            value={simplificationLevel}
            onChange={handleLevelChange}
          >
            <option value="1">تمهيدي</option>
            <option value="2">سهل</option>
            <option value="3">متوسط</option>
            <option value="4">متقدم</option>
            <option value="5">احترافي</option>
          </select>
          
          <button
            onClick={handleSimplificationSubmit}
            disabled={isLoadingSimplification}
          >
            {isLoadingSimplification ? 'جاري التبسيط...' : 'تبسيط النص'}
          </button>

          {error && (
            <div className="error">
              <h3>خطأ:</h3>
              <p>{error}</p>
            </div>
          )}

          {simplifiedText && (
            <div className="success">
              <h3>النص المبسط</h3>
              <textarea
                value={simplifiedText}
                readOnly
                dir="auto"
              />
            </div>
          )}

          {simplifiedText && (
            <button
              onClick={handleGrammarSimplificationSubmit}
              disabled={isLoadingGrammarSimplification}
              style={{ marginTop: '10px' }}
            >
              {isLoadingGrammarSimplification ? 'جاري التبسيط النحوي...' : 'تبسيط النص نحوياً'}
            </button>
          )}

          {grammaticallySimplifiedText && (
            <div className="success">
              <h3>النص المبسط نحوياً</h3>
              <textarea
                value={grammaticallySimplifiedText}
                readOnly
                dir="auto"
              />
            </div>
          )}
        </div>
      ) : (
        <p>لا توجد بيانات لعرضها. يرجى العودة إلى الصفحة السابقة وإعادة المحاولة.</p>
      )}
    </div>
  );
};

export default Analysis;
