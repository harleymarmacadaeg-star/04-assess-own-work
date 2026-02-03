import React, { useState } from 'react';
import Layout from './components/Layout';
import SlideContent from './components/SlideContent';
import Navigation from './components/Navigation';
import { lessonData } from './data/lessonData';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    if (activeIndex < lessonData.length - 1) {
      setActiveIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }
  };

  return (
    <Layout 
      menuItems={lessonData} 
      activeIndex={activeIndex} 
      onMenuClick={setActiveIndex}
    >
      <SlideContent data={lessonData[activeIndex]} />
      
      <Navigation 
        activeIndex={activeIndex} 
        total={lessonData.length} 
        onNext={handleNext} 
        onPrev={handlePrev} 
      />
    </Layout>
  );
}

export default App;