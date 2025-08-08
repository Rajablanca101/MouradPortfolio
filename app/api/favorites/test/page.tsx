'use client';

import { useState } from 'react';

export default function TestFavorites() {
  const [favorites, setFavorites] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testGet = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/favorites');
      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const testPost = async (designId: string, action: 'increment' | 'decrement') => {
    setLoading(true);
    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ designId, action }),
      });
      const data = await response.json();
      console.log('POST response:', data);
      // Refresh favorites
      await testGet();
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Test Favorites API</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={testGet} disabled={loading}>
          Get Favorites
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => testPost('design1', 'increment')} disabled={loading}>
          Increment Design 1
        </button>
        <button onClick={() => testPost('design1', 'decrement')} disabled={loading} style={{ marginLeft: '10px' }}>
          Decrement Design 1
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => testPost('design2', 'increment')} disabled={loading}>
          Increment Design 2
        </button>
        <button onClick={() => testPost('design2', 'decrement')} disabled={loading} style={{ marginLeft: '10px' }}>
          Decrement Design 2
        </button>
      </div>

      {favorites && (
        <div>
          <h2>Current Favorites:</h2>
          <pre>{JSON.stringify(favorites, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}