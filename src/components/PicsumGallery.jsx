import React, { useState, useEffect } from 'react';

function PicsumGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const limit = 10;

  const fetchRandomImages = async () => {
    setLoading(true);
    setError(null);
    try {
      const randomPage = Math.floor(Math.random() * 100) + 1;
      const response = await fetch(`https://picsum.photos/v2/list?page=${randomPage}&limit=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch images');
      const data = await response.json();
      setImages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomImages();
  }, []);

  return (
    <div>
      <div className="gallery">
        {images.map((image) => (
          <div key={image.id} className="image-card">
            <img src={image.download_url} alt={image.author} style={{ maxWidth: '100%' }} />
            <p>{image.author}</p>
            <a
              href={image.download_url}
              download={`picsum_${image.id}.jpg`}
              style={{
                display: 'inline-block',
                marginTop: '8px',
                padding: '6px 12px',
                backgroundColor: '#007bff',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              Download
            </a>
          </div>
        ))}
      </div>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <button
        onClick={fetchRandomImages}
        disabled={loading}
        style={{ margin: '20px auto', display: 'block', padding: '10px 20px', fontSize: '16px' }}
      >
        {loading ? 'Loading...' : 'Fetch Random Photos'}
      </button>
    </div>
  );
}

export default PicsumGallery;
