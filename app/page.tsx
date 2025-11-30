'use client';

import { useState } from 'react';

interface VideoData {
  url: string;
  thumbnail: string;
  title: string;
  duration: string;
  // Tambahkan properti lain jika diperlukan
}

export default function Home() {
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<VideoData | null>(null);

  const handleDownload = async () => {
    if (!videoUrl) {
      setError('Please enter a video URL.');
      return;
    }

    setLoading(true);
    setError(null);
    setVideoData(null);

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: videoUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process video');
      }

      setVideoData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 sm:p-24">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Video Downloader
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Download video dari Instagram, Facebook, dan YouTube dengan mudah.
        </p>

        <div className="flex gap-2 mb-6">
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Paste video URL here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && handleDownload()}
          />
          <button
            onClick={handleDownload}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'Processing...' : 'Download'}
          </button>
        </div>

        {loading && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Sedang mencari video...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
            {error}
          </div>
        )}

        {videoData && (
          <div className="mt-6 border-t pt-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Download Ready!</h2>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <img
                src={videoData.thumbnail}
                alt="Video thumbnail"
                className="w-full sm:w-32 h-32 object-cover rounded-lg shadow-md"
              />
              <div className="flex-1 text-center sm:text-left">
                <p className="font-medium text-gray-800 truncate">{videoData.title || 'No Title'}</p>
                <p className="text-sm text-gray-500 mb-3">Duration: {videoData.duration || 'N/A'}</p>
                <a
                  href={videoData.url}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                >
                  Download Video
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}