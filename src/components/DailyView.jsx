import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { Check, Clock, FileText, Save, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { getDailyData, saveDailyData } from '../utils/db';
import { getTodaysQuote } from '../utils/quotes';

dayjs.locale('ko');

const DailyView = ({ selectedDate, onDateChange }) => {
  const [data, setData] = useState({
    goals: '',
    todos: [],
    schedule: { am: [], pm: [] },
    notes: '',
  });
  const [newTodo, setNewTodo] = useState('');
  const [todoPriority, setTodoPriority] = useState('A');
  const [saving, setSaving] = useState(false);
  const [quote] = useState(getTodaysQuote());

  const dateStr = dayjs(selectedDate).format('YYYY-MM-DD');
  const dayOfWeek = dayjs(selectedDate).format('dddd');
  const dayNumber = dayjs(selectedDate).date();

  useEffect(() => {
    loadData();
  }, [dateStr]);

  const loadData = async () => {
    const saved = await getDailyData(dateStr);
    if (saved) {
      setData({
        goals: saved.goals || '',
        todos: saved.todos || [],
        schedule: saved.schedule || { am: [], pm: [] },
        notes: saved.notes || '',
      });
    } else {
      setData({
        goals: '',
        todos: [],
        schedule: { am: [], pm: [] },
        notes: '',
      });
    }
  };

  const saveData = async () => {
    setSaving(true);
    await saveDailyData(dateStr, data);
    setTimeout(() => setSaving(false), 500);
  };

  useEffect(() => {
    const timeout = setTimeout(saveData, 500);
    return () => clearTimeout(timeout);
  }, [data, dateStr]);

  const addTodo = () => {
    if (newTodo.trim()) {
      setData({
        ...data,
        todos: [...data.todos, { id: Date.now(), text: newTodo, priority: todoPriority, completed: false }],
      });
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setData({
      ...data,
      todos: data.todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    });
  };

  const deleteTodo = (id) => {
    setData({
      ...data,
      todos: data.todos.filter(todo => todo.id !== id),
    });
  };

  const addScheduleItem = (period) => {
    const time = prompt('시간을 입력하세요 (예: 09:00)');
    const text = prompt('일정 내용을 입력하세요');
    if (time && text) {
      setData({
        ...data,
        schedule: {
          ...data.schedule,
          [period]: [...data.schedule[period], { id: Date.now(), time, text }],
        },
      });
    }
  };

  const deleteScheduleItem = (period, id) => {
    setData({
      ...data,
      schedule: {
        ...data.schedule,
        [period]: data.schedule[period].filter(item => item.id !== id),
      },
    });
  };

  const completedCount = data.todos.filter(t => t.completed).length;
  const totalCount = data.todos.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const priorities = ['A', 'B', 'C'];
  const sortedTodos = [...data.todos].sort((a, b) => {
    const aIdx = priorities.indexOf(a.priority);
    const bIdx = priorities.indexOf(b.priority);
    if (aIdx !== bIdx) return aIdx - bIdx;
    return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
  });

  return (
    <div className="w-full h-full bg-ivory-50 flex flex-col">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onDateChange(dayjs(selectedDate).subtract(1, 'day').toDate())}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              aria-label="이전 날"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-3xl md:text-4xl font-bold text-red-600">{dayNumber}</span>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-semibold text-gray-900">
                  {dayjs(selectedDate).format('YYYY년 M월')}
                </span>
                <span className="text-sm text-gray-600">{dayOfWeek}</span>
              </div>
            </div>
            <button
              onClick={() => onDateChange(dayjs(selectedDate).add(1, 'day').toDate())}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              aria-label="다음 날"
            >
              <ChevronRight size={20} />
            </button>
            <button
              onClick={() => onDateChange(new Date())}
              className="px-3 py-1 text-sm bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors flex items-center gap-1"
            >
              <Calendar size={14} />
              오늘
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="text-sm md:text-base text-gray-700 italic max-w-md">
              "{quote.text}"
              <span className="block text-xs text-gray-500 mt-1">- {quote.author}</span>
            </div>
            {saving && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Save size={16} className="animate-spin" />
                <span>저장 중...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto px-4 md:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 좌측: 목표 및 할 일 */}
            <div className="space-y-6">
              {/* 오늘의 목표 */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">오늘의 목표</h3>
                <textarea
                  value={data.goals}
                  onChange={(e) => setData({ ...data, goals: e.target.value })}
                  placeholder="오늘 달성하고 싶은 목표를 작성하세요..."
                  className="w-full h-32 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-point-blue-500 focus:border-transparent"
                />
              </div>

              {/* 우선순위 할 일 */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">오늘의 우선업무</h3>
                  <div className="flex items-center gap-2">
                    <select
                      value={todoPriority}
                      onChange={(e) => setTodoPriority(e.target.value)}
                      className="text-xs border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="할 일을 입력하세요..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-blue-500"
                  />
                  <button
                    onClick={addTodo}
                    className="px-4 py-2 bg-point-blue-500 text-white rounded-md hover:bg-point-blue-600 transition-colors"
                  >
                    추가
                  </button>
                </div>

                <div className="space-y-2">
                  {sortedTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className={`flex items-center gap-3 p-3 rounded-md border ${
                        todo.completed
                          ? 'bg-gray-50 border-gray-200 opacity-60'
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                          todo.completed
                            ? 'bg-point-blue-500 border-point-blue-500 text-white'
                            : 'border-gray-300 hover:border-point-blue-500'
                        }`}
                      >
                        {todo.completed && <Check size={14} />}
                      </button>
                      <span
                        className={`flex-1 text-sm ${
                          todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}
                      >
                        [{todo.priority}] {todo.text}
                      </span>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                  ))}
                  {data.todos.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">할 일이 없습니다.</p>
                  )}
                </div>
              </div>
            </div>

            {/* 우측: 일정표 및 메모 */}
            <div className="space-y-6">
              {/* 시간별 일정표 */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">예정일정</h3>
                
                {/* 오전 */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">AM</span>
                    <button
                      onClick={() => addScheduleItem('am')}
                      className="text-xs text-point-blue-500 hover:text-point-blue-700"
                    >
                      + 추가
                    </button>
                  </div>
                  <div className="space-y-2">
                    {data.schedule.am.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                        <Clock size={14} className="text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">{item.time}</span>
                        <span className="flex-1 text-sm text-gray-900">{item.text}</span>
                        <button
                          onClick={() => deleteScheduleItem('am', item.id)}
                          className="text-red-500 hover:text-red-700 text-xs"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 오후 */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">PM</span>
                    <button
                      onClick={() => addScheduleItem('pm')}
                      className="text-xs text-point-blue-500 hover:text-point-blue-700"
                    >
                      + 추가
                    </button>
                  </div>
                  <div className="space-y-2">
                    {data.schedule.pm.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                        <Clock size={14} className="text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">{item.time}</span>
                        <span className="flex-1 text-sm text-gray-900">{item.text}</span>
                        <button
                          onClick={() => deleteScheduleItem('pm', item.id)}
                          className="text-red-500 hover:text-red-700 text-xs"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 오늘의 기록사항 */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText size={18} />
                  오늘의 기록사항
                </h3>
                <textarea
                  value={data.notes}
                  onChange={(e) => setData({ ...data, notes: e.target.value })}
                  placeholder="오늘의 생각, 감사, 일기 등을 기록하세요..."
                  className="w-full h-64 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-point-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 하단: 진행률 바 */}
      {totalCount > 0 && (
        <div className="bg-white border-t border-gray-200 px-4 md:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">완료율</span>
            <span className="text-sm text-gray-600">{completedCount} / {totalCount}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-point-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyView;

