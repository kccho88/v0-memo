import React, { useState, useEffect } from 'react';
import { saveVisionData, getVisionData } from '../utils/db';
import { Target } from 'lucide-react';

const VisionView = () => {
  const [data, setData] = useState({
    goals: [
      { value: '', why: '', target: '' },
      { value: '', why: '', target: '' },
      { value: '', why: '', target: '' },
      { value: '', why: '', target: '' },
    ],
    actionPlans: [
      { steps: [] },
      { steps: [] },
      { steps: [] },
      { steps: [] },
    ],
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const saved = await getVisionData();
    if (saved) {
      setData(saved);
    }
  };

  const saveData = async () => {
    setSaving(true);
    await saveVisionData(data);
    setTimeout(() => setSaving(false), 500);
  };

  useEffect(() => {
    const timeout = setTimeout(saveData, 500);
    return () => clearTimeout(timeout);
  }, [data]);

  const updateGoal = (index, field, value) => {
    const newGoals = [...data.goals];
    newGoals[index] = { ...newGoals[index], [field]: value };
    setData({ ...data, goals: newGoals });
  };

  const addStep = (goalIndex) => {
    const newPlans = [...data.actionPlans];
    const newStep = {
      id: Date.now(),
      order: (newPlans[goalIndex].steps?.length || 0) + 1,
      how: '',
      deadline: '',
    };
    newPlans[goalIndex] = {
      steps: [...(newPlans[goalIndex].steps || []), newStep],
    };
    setData({ ...data, actionPlans: newPlans });
  };

  const updateStep = (goalIndex, stepId, field, value) => {
    const newPlans = [...data.actionPlans];
    newPlans[goalIndex] = {
      steps: newPlans[goalIndex].steps.map(step =>
        step.id === stepId ? { ...step, [field]: value } : step
      ),
    };
    setData({ ...data, actionPlans: newPlans });
  };

  const deleteStep = (goalIndex, stepId) => {
    const newPlans = [...data.actionPlans];
    newPlans[goalIndex] = {
      steps: newPlans[goalIndex].steps.filter(step => step.id !== stepId),
    };
    setData({ ...data, actionPlans: newPlans });
  };

  const pyramidLevels = [
    { label: '주간/월별', level: 1 },
    { label: '실행', level: 2 },
    { label: '목표설정', level: 3 },
    { label: '계획', level: 4 },
    { label: '가치확인', level: 5 },
    { label: '발견', level: 6 },
  ];

  return (
    <div className="w-full h-full bg-ivory-50">
      {/* 상단 헤더 */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">2026 VISION</h2>
            <p className="text-sm text-gray-600">가치/역할/사명서/목표</p>
          </div>
          {saving && (
            <div className="text-sm text-gray-500">저장 중...</div>
          )}
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="container mx-auto px-4 md:px-8 py-6">
        {/* 목표 설정 섹션 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {data.goals.map((goal, goalIndex) => (
            <div key={goalIndex} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="flex-1 space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">
                      가치/역할/사명 왜?:
                    </label>
                    <input
                      type="text"
                      value={goal.value}
                      onChange={(e) => updateGoal(goalIndex, 'value', e.target.value)}
                      placeholder="가치, 역할, 사명을 입력하세요..."
                      className="w-full px-3 py-2 text-sm border-b-2 border-gray-300 focus:outline-none focus:border-point-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">
                      목표(무엇을? 언제까지?):
                    </label>
                    <input
                      type="text"
                      value={goal.target}
                      onChange={(e) => updateGoal(goalIndex, 'target', e.target.value)}
                      placeholder="목표와 기한을 입력하세요..."
                      className="w-full px-3 py-2 text-sm border-b-2 border-gray-300 focus:outline-none focus:border-point-blue-500"
                    />
                  </div>
                </div>

                {/* 피라미드 다이어그램 */}
                <div className="flex-shrink-0">
                  <div className="flex flex-col items-end gap-0.5">
                    {pyramidLevels.map((level, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-gray-600 bg-gray-50 px-2 py-0.5 rounded"
                        style={{
                          width: `${60 + idx * 15}px`,
                          fontSize: '9px',
                        }}
                      >
                        {level.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 실행 계획 섹션 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.actionPlans.map((plan, goalIndex) => (
            <div key={goalIndex} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">실행 계획 {goalIndex + 1}</h3>
                  <button
                    onClick={() => addStep(goalIndex)}
                    className="text-xs text-point-blue-500 hover:text-point-blue-700"
                  >
                    + 단계 추가
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-12 gap-2 text-xs font-medium text-gray-700 mb-2 pb-2 border-b">
                  <div className="col-span-1">순서</div>
                  <div className="col-span-7">중간단계 어떻게?</div>
                  <div className="col-span-4">기한</div>
                </div>

                {plan.steps?.map((step, stepIndex) => (
                  <div key={step.id} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-1 text-xs text-gray-600">
                      {stepIndex + 1}
                    </div>
                    <input
                      type="text"
                      value={step.how}
                      onChange={(e) => updateStep(goalIndex, step.id, 'how', e.target.value)}
                      placeholder="실행 방법..."
                      className="col-span-7 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-point-blue-500"
                    />
                    <input
                      type="text"
                      value={step.deadline}
                      onChange={(e) => updateStep(goalIndex, step.id, 'deadline', e.target.value)}
                      placeholder="기한..."
                      className="col-span-3 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-point-blue-500"
                    />
                    <button
                      onClick={() => deleteStep(goalIndex, step.id)}
                      className="col-span-1 text-red-500 hover:text-red-700 text-xs"
                    >
                      삭제
                    </button>
                  </div>
                ))}

                {(!plan.steps || plan.steps.length === 0) && (
                  <p className="text-xs text-gray-400 text-center py-4">
                    실행 단계를 추가하세요
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisionView;

