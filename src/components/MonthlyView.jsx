import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllDailyData } from '../utils/db';

dayjs.locale('ko');

const MonthlyView = ({ selectedDate, onDateChange }) => {
  const [currentMonth, setCurrentMonth] = useState(dayjs(selectedDate));
  const [dailyData, setDailyData] = useState({});
  const [hoveredDate, setHoveredDate] = useState(null);

  useEffect(() => {
    loadDailyData();
  }, [currentMonth]);

  const loadDailyData = async () => {
    const allData = await getAllDailyData();
    const dataMap = {};
    allData.forEach(item => {
      if (item.date) {
        dataMap[item.date] = item;
      }
    });
    setDailyData(dataMap);
  };

  const getDaysInMonth = () => {
    const startOfMonth = currentMonth.startOf('month');
    const endOfMonth = currentMonth.endOf('month');
    const startDay = startOfMonth.day();
    const daysInMonth = endOfMonth.date();
    
    const days = [];
    
    // 이전 달의 마지막 날들
    for (let i = startDay - 1; i >= 0; i--) {
      days.push(startOfMonth.subtract(i + 1, 'day'));
    }
    
    // 현재 달의 날들
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(startOfMonth.add(i - 1, 'day'));
    }
    
    // 다음 달의 첫 날들 (총 42개로 맞추기)
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push(endOfMonth.add(i, 'day'));
    }
    
    return days;
  };

  const hasData = (dateStr) => {
    const data = dailyData[dateStr];
    return data && (
      (data.todos && data.todos.length > 0) ||
      (data.goals && data.goals.trim()) ||
      (data.notes && data.notes.trim()) ||
      (data.schedule && (data.schedule.am?.length > 0 || data.schedule.pm?.length > 0))
    );
  };

  const getTodoCount = (dateStr) => {
    const data = dailyData[dateStr];
    if (!data || !data.todos) return 0;
    return data.todos.filter(t => !t.completed).length;
  };

  const days = getDaysInMonth();
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const monthName = currentMonth.format('YYYY년 M월');
  const isCurrentMonth = (day) => day.month() === currentMonth.month();

  const goToPrevMonth = () => {
    setCurrentMonth(currentMonth.subtract(1, 'month'));
  };

  const goToNextMonth = () => {
    setCurrentMonth(currentMonth.add(1, 'month'));
  };

  const goToToday = () => {
    setCurrentMonth(dayjs());
    onDateChange(dayjs());
  };

  return (
    <div className="w-full h-full bg-ivory-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={goToPrevMonth}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-2xl font-bold text-gray-900">{monthName}</h2>
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <button
            onClick={goToToday}
            className="px-4 py-2 text-sm bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors"
          >
            오늘
          </button>
        </div>
      </div>

      {/* 캘린더 */}
      <div className="container mx-auto px-4 md:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* 요일 헤더 */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['일', '월', '화', '수', '목', '금', '토'].map((day, index) => (
              <div
                key={index}
                className={`text-center text-sm font-semibold py-2 ${
                  index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-700'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 날짜 그리드 */}
          <div className="space-y-2">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-cols-7 gap-2">
                {week.map((day, dayIndex) => {
                  const dateStr = day.format('YYYY-MM-DD');
                  const isToday = day.isSame(dayjs(), 'day');
                  const isInCurrentMonth = isCurrentMonth(day);
                  const dayHasData = hasData(dateStr);
                  const todoCount = getTodoCount(dateStr);
                  const isHovered = hoveredDate === dateStr;

                  return (
                    <div
                      key={dayIndex}
                      onClick={() => {
                        onDateChange(day.toDate());
                      }}
                      onMouseEnter={() => setHoveredDate(dateStr)}
                      onMouseLeave={() => setHoveredDate(null)}
                      className={`
                        aspect-square p-2 rounded-lg border transition-all cursor-pointer
                        ${isToday
                          ? 'bg-red-50 border-red-300 ring-2 ring-red-200'
                          : isInCurrentMonth
                          ? dayHasData
                            ? 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                          : 'bg-gray-50 border-gray-100 opacity-50'
                        }
                        ${isHovered && isInCurrentMonth ? 'shadow-md scale-105' : ''}
                      `}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-sm font-medium ${
                            isToday
                              ? 'text-red-600'
                              : isInCurrentMonth
                              ? 'text-gray-900'
                              : 'text-gray-400'
                          }`}
                        >
                          {day.date()}
                        </span>
                        {dayHasData && isInCurrentMonth && (
                          <span className="text-xs text-point-blue-600 font-medium">
                            {todoCount > 0 && `${todoCount}`}
                          </span>
                        )}
                      </div>
                      {dayHasData && isInCurrentMonth && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {dailyData[dateStr]?.todos?.slice(0, 2).map((todo, idx) => (
                            <div
                              key={idx}
                              className="text-xs px-1 py-0.5 bg-point-blue-100 text-point-blue-700 rounded truncate"
                              title={todo.text}
                            >
                              {todo.text}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyView;

