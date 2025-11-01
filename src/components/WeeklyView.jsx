import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { getWeeklyData, saveWeeklyData } from '../utils/db';
import { getDailyData } from '../utils/db';

dayjs.locale('ko');

const WeeklyView = ({ selectedDate, onDateChange }) => {
  const [weekData, setWeekData] = useState({
    healthGoal: '',
    workGoal: '',
    personalGoal: '',
    mentalGoal: '',
    roles: [{ role: '', goal: '' }, { role: '', goal: '' }, { role: '', goal: '' }, { role: '', goal: '' }],
    notes: '',
  });
  const [dailyEntries, setDailyEntries] = useState({});
  const [saving, setSaving] = useState(false);

  const weekStart = dayjs(selectedDate).startOf('week');
  const weekEnd = dayjs(selectedDate).endOf('week');
  const weekStartStr = weekStart.format('YYYY-MM-DD');

  const days = [];
  for (let i = 0; i < 7; i++) {
    days.push(weekStart.add(i, 'day'));
  }

  useEffect(() => {
    loadData();
    loadDailyEntries();
  }, [weekStartStr]);

  const loadData = async () => {
    const saved = await getWeeklyData(weekStartStr);
    if (saved) {
      setWeekData({
        healthGoal: saved.healthGoal || '',
        workGoal: saved.workGoal || '',
        personalGoal: saved.personalGoal || '',
        mentalGoal: saved.mentalGoal || '',
        roles: saved.roles || [{ role: '', goal: '' }, { role: '', goal: '' }, { role: '', goal: '' }, { role: '', goal: '' }],
        notes: saved.notes || '',
      });
    }
  };

  const loadDailyEntries = async () => {
    const entries = {};
    for (const day of days) {
      const dateStr = day.format('YYYY-MM-DD');
      const data = await getDailyData(dateStr);
      if (data) {
        entries[dateStr] = data;
      }
    }
    setDailyEntries(entries);
  };

  const saveData = async () => {
    setSaving(true);
    await saveWeeklyData(weekStartStr, weekData);
    setTimeout(() => setSaving(false), 500);
  };

  useEffect(() => {
    const timeout = setTimeout(saveData, 500);
    return () => clearTimeout(timeout);
  }, [weekData, weekStartStr]);

  const updateRole = (index, field, value) => {
    const newRoles = [...weekData.roles];
    newRoles[index] = { ...newRoles[index], [field]: value };
    setWeekData({ ...weekData, roles: newRoles });
  };

  const getDayTodos = (dateStr) => {
    const dayData = dailyEntries[dateStr];
    if (!dayData || !dayData.todos) return [];
    return dayData.todos.filter(t => !t.completed).slice(0, 5);
  };

  return (
    <div className="w-full h-full bg-ivory-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onDateChange(dayjs(selectedDate).subtract(1, 'week').toDate())}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              aria-label="이전 주"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {dayjs(selectedDate).format('YYYY년 M월')}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {weekStart.format('YYYY.M.D')} - {weekEnd.format('YYYY.M.D')}
              </p>
            </div>
            <button
              onClick={() => onDateChange(dayjs(selectedDate).add(1, 'week').toDate())}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              aria-label="다음 주"
            >
              <ChevronRight size={20} />
            </button>
            <button
              onClick={() => onDateChange(new Date())}
              className="px-3 py-1 text-sm bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors flex items-center gap-1"
            >
              <Calendar size={14} />
              이번 주
            </button>
          </div>
          {saving && (
            <div className="text-sm text-gray-500">저장 중...</div>
          )}
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="container mx-auto px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 좌측: 주간 달력 */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {days.map((day, index) => {
                  const dateStr = day.format('YYYY-MM-DD');
                  const dayName = day.format('ddd');
                  const dayNum = day.date();
                  const isToday = day.isSame(dayjs(), 'day');
                  const isNewMonth = day.month() !== dayjs(selectedDate).month();
                  const todos = getDayTodos(dateStr);

                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        isToday
                          ? 'bg-red-50 border-red-300'
                          : isNewMonth
                          ? 'bg-pink-50 border-pink-200'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-gray-500">ABC</span>
                        <span className={`text-sm font-semibold ${
                          isToday || isNewMonth ? 'text-red-600' : 'text-gray-900'
                        }`}>
                          {dayName} {dayNum}
                        </span>
                      </div>
                      <div className="space-y-1 mt-3">
                        {todos.map((todo, todoIdx) => (
                          <div key={todoIdx} className="text-xs text-gray-700 line-clamp-1">
                            • [{todo.priority}] {todo.text}
                          </div>
                        ))}
                        {todos.length === 0 && (
                          <div className="text-xs text-gray-400">할 일 없음</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 우측: 주간 컴파스 */}
          <div className="lg:col-span-4">
            <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-lg shadow-sm border border-pink-200 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-red-700 mb-1">Weekly Compass</h3>
                <p className="text-sm text-red-600">한주의 목표</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    신체(건강)
                  </label>
                  <textarea
                    value={weekData.healthGoal}
                    onChange={(e) => setWeekData({ ...weekData, healthGoal: e.target.value })}
                    placeholder="건강 관련 목표..."
                    className="w-full h-16 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    업무
                  </label>
                  <textarea
                    value={weekData.workGoal}
                    onChange={(e) => setWeekData({ ...weekData, workGoal: e.target.value })}
                    placeholder="업무 관련 목표..."
                    className="w-full h-16 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    개인
                  </label>
                  <textarea
                    value={weekData.personalGoal}
                    onChange={(e) => setWeekData({ ...weekData, personalGoal: e.target.value })}
                    placeholder="개인 관련 목표..."
                    className="w-full h-16 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    정신(엔탈)
                  </label>
                  <textarea
                    value={weekData.mentalGoal}
                    onChange={(e) => setWeekData({ ...weekData, mentalGoal: e.target.value })}
                    placeholder="정신/마음 관련 목표..."
                    className="w-full h-16 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                {weekData.roles.map((roleData, index) => (
                  <div key={index}>
                    <div className="flex gap-2 mb-1">
                      <input
                        type="text"
                        value={roleData.role}
                        onChange={(e) => updateRole(index, 'role', e.target.value)}
                        placeholder="역할"
                        className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                    <textarea
                      value={roleData.goal}
                      onChange={(e) => updateRole(index, 'goal', e.target.value)}
                      placeholder="목표:"
                      className="w-full h-12 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    NOTE
                  </label>
                  <textarea
                    value={weekData.notes}
                    onChange={(e) => setWeekData({ ...weekData, notes: e.target.value })}
                    placeholder="주간 메모..."
                    className="w-full h-24 p-2 text-sm border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyView;

