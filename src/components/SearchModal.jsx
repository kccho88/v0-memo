import React, { useState, useEffect } from 'react';
import { X, Calendar, FileText } from 'lucide-react';
import dayjs from 'dayjs';
import { getAllDailyData } from '../utils/db';

const SearchModal = ({ isOpen, onClose, onDateSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    if (isOpen) {
      loadAllData();
    }
  }, [isOpen]);

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch();
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  const loadAllData = async () => {
    const data = await getAllDailyData();
    setAllData(data);
  };

  const performSearch = () => {
    const query = searchQuery.toLowerCase();
    const matches = [];

    allData.forEach(item => {
      const matches_in_item = [];

      // 날짜 검색
      if (item.date && item.date.includes(query)) {
        matches_in_item.push({ type: 'date', text: item.date });
      }

      // 목표 검색
      if (item.goals && item.goals.toLowerCase().includes(query)) {
        matches_in_item.push({ type: 'goals', text: item.goals });
      }

      // 할 일 검색
      if (item.todos) {
        item.todos.forEach(todo => {
          if (todo.text && todo.text.toLowerCase().includes(query)) {
            matches_in_item.push({ type: 'todo', text: todo.text });
          }
        });
      }

      // 메모 검색
      if (item.notes && item.notes.toLowerCase().includes(query)) {
        matches_in_item.push({ type: 'notes', text: item.notes });
      }

      if (matches_in_item.length > 0) {
        matches.push({
          date: item.date,
          matches: matches_in_item,
        });
      }
    });

    setResults(matches);
  };

  const handleDateClick = (dateStr) => {
    const date = dayjs(dateStr).toDate();
    onDateSelect(date);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">검색</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* 검색 입력 */}
        <div className="p-6 border-b border-gray-200">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="날짜 또는 키워드로 검색..."
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-blue-500"
            autoFocus
          />
        </div>

        {/* 결과 */}
        <div className="flex-1 overflow-auto p-6">
          {searchQuery.trim() === '' ? (
            <div className="text-center text-gray-500 py-12">
              <FileText size={48} className="mx-auto mb-4 text-gray-400" />
              <p>검색어를 입력하세요</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <p>검색 결과가 없습니다</p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((result, index) => (
                <div
                  key={index}
                  onClick={() => handleDateClick(result.date)}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="font-semibold text-gray-900">
                      {dayjs(result.date).format('YYYY년 M월 D일 dddd')}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {result.matches.map((match, matchIndex) => (
                      <div key={matchIndex} className="text-sm text-gray-700">
                        <span className="text-xs text-gray-500 mr-2">
                          {match.type === 'date' ? '날짜' :
                           match.type === 'goals' ? '목표' :
                           match.type === 'todo' ? '할 일' :
                           match.type === 'notes' ? '메모' : ''}
                        </span>
                        {match.text.length > 100
                          ? match.text.substring(0, 100) + '...'
                          : match.text}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

