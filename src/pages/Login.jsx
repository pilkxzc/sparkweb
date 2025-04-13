import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function Login() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.startsWith('@')) {
      setError('Username повинен починатися з @');
      return;
    }

    try {
      // Create or update user profile
      const userRef = doc(db, 'profiles', currentUser.uid);
      await setDoc(userRef, {
        telegramUsername: username,
        createdAt: new Date(),
        active: true
      }, { merge: true });

      navigate('/');
    } catch (error) {
      console.error('Error saving username:', error);
      setError('Помилка при збереженні username');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary-50 to-primary-100 p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary-600 mb-2">Spark</h1>
        <p className="text-gray-600">Знайомства нового покоління</p>
      </div>
      
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telegram Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@username"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Продовжити
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <button className="text-primary-600 hover:text-primary-700">
            Про платформу
          </button>
        </div>
      </div>
    </div>
  );
} 