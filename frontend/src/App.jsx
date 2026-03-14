import { useState } from 'react';
import Hero from './components/Hero';
import WishesModal from './components/WishesModal';
import SuccessToast from './components/SuccessToast';
import Footer from './components/Footer';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <div className="h-screen w-full bg-night-900 overflow-hidden flex flex-col">
      {/* Hero Section - Full Screen */}
      <Hero onOpenModal={handleOpenModal} />

      {/* Footer */}
      <Footer />

      {/* Wishes Modal */}
      <WishesModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSuccess={handleSuccess} 
      />

      {/* Success Toast */}
      <SuccessToast 
        message={successMessage} 
        isVisible={showSuccess} 
        onClose={handleCloseSuccess} 
      />
    </div>
  );
}

export default App;
