import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function Match() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [matchedUser, setMatchedUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatchedUser();
  }, [id]);

  const fetchMatchedUser = async () => {
    try {
      const userDoc = await getDoc(doc(db, 'profiles', id));
      if (userDoc.exists()) {
        setMatchedUser({ id: userDoc.id, ...userDoc.data() });
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching matched user:', error);
      setLoading(false);
    }
  };

  const handleTelegramRedirect = () => {
    if (matchedUser?.telegramUsername) {
      window.open(`https://t.me/${matchedUser.telegramUsername}`, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!matchedUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Профіль не знайдено</h2>
        <button
          onClick={() => navigate('/')}
          className="text-primary-600 hover:text-primary-700"
        >
          Повернутись до перегляду
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary-50 to-primary-100 p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary-600 mb-2">Match!</h1>
        <p className="text-gray-600">Ви обоє поставили ❤️ один одному!</p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex justify-center space-x-8 mb-8">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-2">
              <img
                src={matchedUser.photoURL}
                alt={matchedUser.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-semibold">{matchedUser.name}</p>
          </div>
        </div>

        <button
          onClick={handleTelegramRedirect}
          className="w-full bg-[#0088cc] text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-[#0077b3] transition-colors mb-4"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.98 1.26-5.6 3.7-.53.36-1.01.53-1.44.52-.47-.01-1.38-.27-2.05-.49-.84-.28-1.51-.43-1.45-.91.03-.25.38-.51 1.05-.78 4.12-1.79 6.87-2.97 8.26-3.54 3.93-1.6 4.75-1.88 5.27-1.88.11 0 .36.03.52.18.14.14.18.33.2.52-.01.17.01.37 0 .55z"/>
          </svg>
          <span>Зв'язатися через Telegram</span>
        </button>

        <button
          onClick={() => navigate('/')}
          className="w-full text-primary-600 hover:text-primary-700 py-2"
        >
          Повернутись до перегляду
        </button>
      </div>
    </div>
  );
} 