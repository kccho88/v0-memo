import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllDailyData } from '../utils/db';

dayjs.locale('ko');

const YearlyView = ({ selectedDate, onDateChange }) => {
  const [currentYear, setCurrentYear] = useState(dayjs(selectedDate).year());
  const [dailyData, setDailyData] = useState({});
  const [hoveredDate, setHoveredDate] = useState(null);

  useEffect(() => {
    loadDailyData();
  }, [currentYear]);

  const loadDailyData = async () => {
    const allData = await getAllDailyData();
    const dataMap = {};
    allData.forEach(item => {
      if (item.date) {
        const year = dayjs(item.date).year();
        if (year === currentYear) {
          dataMap[item.date] = item;
        }
      }
    });
    setDailyData(dataMap);
  };

  const hasData = (dateStr) => {
    const data = dailyData[dateStr];
    return data && (
      (data.todos && data.todos.length > 0) ||
      (data.goals && data.goals.trim()) ||
      (data.notes && data.notes.trim())
    );
  };

  const getHolidays = () => {
    // 주요 공휴일 데이터 (2026년 기준)
    return {
      '2026-01-01': '신정',
      '2026-02-08': '설날',
      '2026-02-09': '설날',
      '2026-02-10': '설날',
      '2026-03-01': '삼일절',
      '2026-05-01': '근로자의날',
      '2026-05-05': '어린이날',
      '2026-05-15': '부처님오신날',
      '2026-06-06': '현충일',
      '2026-08-15': '광복절',
      '2026-09-14': '추석',
      '2026-09-15': '추석',
      '2026-09-16': '추석',
      '2026-10-03': '개천절',
      '2026-10-09': '한글날',
      '2026-12-25': '크리스마스',
    };
  };

  const holidays = getHolidays();
  const months = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ];

  const getDaysInMonth = (monthIndex) => {
    const daysInMonth = dayjs(`${currentYear}-${monthIndex + 1}-01`).daysInMonth();
    return Array.from({ length: daysInMonth }, (_, i) => i + 1);
  };

  const getDayOfWeek = (monthIndex, day) => {
    return dayjs(`${currentYear}-${monthIndex + 1}-${day}`).day();
  };

  const goToPrevYear = () => {
    setCurrentYear(currentYear - 1);
  };

  const goToNextYear = () => {
    setCurrentYear(currentYear + 1);
  };

  const goToToday = () => {
    setCurrentYear(dayjs().year());
  };

  return (
    <div className="w-full h-full bg-ivory-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={goToPrevYear}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-2xl font-bold text-gray-900">{currentYear} YEARLY PLAN</h2>
            <button
              onClick={goToNextYear}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <button
            onClick={goToToday}
            className="px-4 py-2 text-sm bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors"
          >
            올해
          </button>
        </div>
      </div>

      {/* 연간 캘린더 */}
      <div className="container mx-auto px-4 md:px-8 py-6 overflow-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* 월 헤더 */}
          <div className="grid grid-cols-12 gap-2 mb-4">
            {months.map((month, index) => (
              <div
                key={index}
                className="text-center text-sm font-semibold text-gray-700 py-2 border-b border-gray-300"
              >
                {month}
              </div>
            ))}
          </div>

          {/* 날짜 그리드 */}
          <div className="grid grid-cols-12 gap-2">
            {months.map((month, monthIndex) => {
              const days = getDaysInMonth(monthIndex);
              const maxDays = 31;
              const rows = Math.ceil(maxDays / 7);

              return (
                <div key={monthIndex} className="border-r border-gray-200 last:border-r-0">
                  {Array.from({ length: rows }).map((_, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 7 }).map((_, dayIndex) => {
                        const dayNum = rowIndex * 7 + dayIndex + 1;
                        const dateStr = dayjs(`${currentYear}-${monthIndex + 1}-${dayNum}`).format('YYYY-MM-DD');
                        const isValidDate = dayNum <= days.length;
                        const dayHasData = isValidDate && hasData(dateStr);
                        const isHoliday = holidays[dateStr];
                        const isHovered = hoveredDate === dateStr && isValidDate;

                        if (!isValidDate) {
                          return <div key={dayIndex} className="h-6"></div>;
                        }

                        return (
                          <div
                            key={dayIndex}
                            onClick={() => {
                              const date = dayjs(dateStr).toDate();
                              onDateChange(date);
                            }}
                            onMouseEnter={() => setHoveredDate(dateStr)}
                            onMouseLeave={() => setHoveredDate(null)}
                            className={`
                              h-6 text-xs flex items-center justify-center rounded transition-all cursor-pointer
                              ${isHoliday
                                ? 'bg-pink-100 text-pink-700 font-medium'
                                : dayHasData
                                ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                : 'text-gray-600 hover:bg-gray-50'
                              }
                              ${isHovered ? 'ring-1 ring-point-blue-400 scale-110' : ''}
                            `}
                            title={isHoliday ? holidays[dateStr] : dateStr}
                          >
                            {dayNum}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* 날짜 범위 헤더 */}
          <div className="grid grid-cols-12 gap-2 mt-4 pt-4 border-t border-gray-200">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="text-center">
                <div className="text-xs text-gray-500 space-y-0.5">
                  {[1, 8, 15, 22, 29].map(day => {
                    if (day <= dayjs(`${currentYear}-${index + 1}-01`).daysInMonth()) {
                      return (
                        <div key={day} className="h-3 flex items-center justify-center">
                          {day}
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 범례 */}
      <div className="container mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-pink-100 border border-pink-300 rounded"></div>
            <span className="text-gray-700">공휴일</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-50 border border-blue-200 rounded"></div>
            <span className="text-gray-700">데이터 있음</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YearlyView;

