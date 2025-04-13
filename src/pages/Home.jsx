import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { db } from '../firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';

export default function Home() {
  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const profilesRef = collection(db, 'profiles');
      const q = query(profilesRef, where('active', '==', true), limit(10));
      const querySnapshot = await getDocs(q);
      const profilesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProfiles(profilesData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profiles:', error);
      setLoading(false);
    }
  };

  const handleSwipe = (direction) => {
    if (direction === 'right') {
      // Handle like
      console.log('Liked profile:', profiles[currentIndex]);
    }
    setCurrentIndex(prev => prev + 1);
  };

  const currentProfile = profiles[currentIndex];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!currentProfile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Немає більше профілів</h2>
        <p className="text-gray-600 text-center">
          Зачекайте трохи, скоро з'являться нові профілі
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-md mx-auto h-screen flex flex-col">
        <div className="flex-1 relative">
          <AnimatePresence>
            <motion.div
              key={currentProfile.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="absolute inset-0"
            >
              <div className="h-full bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                  src={currentProfile.photoURL}
                  alt={currentProfile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <h2 className="text-white text-2xl font-bold">{currentProfile.name}, {currentProfile.age}</h2>
                    <span className="text-white">{currentProfile.gender === 'male' ? '♂️' : '♀️'}</span>
                  </div>
                  <p className="text-white/90">{currentProfile.bio}</p>
                  <p className="text-white/70 text-sm mt-1">{currentProfile.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center space-x-8 p-4">
          <button
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50"
          >
            <FaTimes size={24} />
          </button>
          <button
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-green-500 hover:bg-green-50"
          >
            <FaHeart size={24} />
          </button>
          <button
            className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-blue-500 hover:bg-blue-50"
          >
            <FaPaperPlane size={24} />
          </button>
        </div>
      </div>
    </div>
  );
} 