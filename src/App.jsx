import React, { useState } from 'react';
import dayjs from 'dayjs';
import Navigation from './components/Navigation';
import DailyView from './components/DailyView';
import WeeklyView from './components/WeeklyView';
import MonthlyView from './components/MonthlyView';
import YearlyView from './components/YearlyView';
import VisionView from './components/VisionView';
import GuideView from './components/GuideView';
import NoteView from './components/NoteView';
import InfoView from './components/InfoView';
import SearchModal from './components/SearchModal';
import { generateDailyPDF } from './utils/pdfExport';
import { Download } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('daily');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleViewChange = (view) => {
    setCurrentView(view);
    
    // 일간 뷰로 자동 전환하는 경우가 아니라면 selectedDate 유지
    if (view === 'monthly' || view === 'yearly' || view === 'weekly') {
      // 뷰 변경 시 날짜는 유지
    }
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    // 날짜를 변경하면 일간 뷰로 전환
    setCurrentView('daily');
  };

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
  };

  const handleSearchDateSelect = (date) => {
    setSelectedDate(date);
    setCurrentView('daily');
  };

  const handleExportPDF = async () => {
    try {
      await generateDailyPDF(selectedDate);
    } catch (error) {
      console.error('PDF 생성 실패:', error);
      alert('PDF 생성에 실패했습니다.');
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'yearly':
        return <YearlyView selectedDate={selectedDate} onDateChange={handleDateChange} />;
      case 'guide':
        return <GuideView />;
      case 'vision':
        return <VisionView />;
      case 'monthly':
        return <MonthlyView selectedDate={selectedDate} onDateChange={handleDateChange} />;
      case 'weekly':
        return <WeeklyView selectedDate={selectedDate} onDateChange={handleDateChange} />;
      case 'daily':
      default:
        return <DailyView selectedDate={selectedDate} onDateChange={handleDateChange} />;
      case 'future':
        return <NoteView />;
      case 'note':
        return <NoteView />;
      case 'info':
        return <InfoView />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory-50 flex flex-col">
      <Navigation 
        currentView={currentView} 
        onViewChange={handleViewChange}
        onSearchClick={handleSearchClick}
      />
      
      {/* PDF 내보내기 버튼 (일간 뷰에서만 표시) */}
      {currentView === 'daily' && (
        <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-2">
          <div className="flex justify-end">
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors"
            >
              <Download size={16} />
              PDF로 내보내기
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-hidden">
        {renderView()}
      </main>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={handleSearchClose}
        onDateSelect={handleSearchDateSelect}
      />
    </div>
  );
}

export default App;

