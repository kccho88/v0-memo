import React from 'react';
import { BookOpen, Target, Calendar, CheckCircle } from 'lucide-react';

const GuideView = () => {
  return (
    <div className="w-full h-full bg-ivory-50">
      <div className="container mx-auto px-4 md:px-8 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={32} className="text-point-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900">사용 가이드</h2>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target size={20} className="text-point-blue-500" />
                프랭클린 플래너란?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                프랭클린 플래너는 가치 중심의 시간 관리 시스템입니다. 다음 순서로 계획을 수립합니다:
              </p>
              <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                <li><strong>가치 확인:</strong> 자신의 핵심 가치를 명확히 합니다.</li>
                <li><strong>역할 정의:</strong> 삶에서 담당하는 역할들을 정리합니다.</li>
                <li><strong>장기 목표 설정:</strong> 각 역할에 따른 장기 목표를 설정합니다.</li>
                <li><strong>중기 계획:</strong> 월간/주간 계획을 수립합니다.</li>
                <li><strong>일일 실행:</strong> 매일 우선순위가 있는 할 일을 수행합니다.</li>
              </ol>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar size={20} className="text-point-blue-500" />
                뷰별 활용법
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-point-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">연간 뷰 (YEARLY)</h4>
                  <p className="text-gray-700 text-sm">
                    한 해 전체를 한눈에 볼 수 있습니다. 중요한 날짜와 공휴일을 확인하고 
                    장기 일정을 계획할 때 활용하세요.
                  </p>
                </div>
                <div className="border-l-4 border-point-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">비전 뷰 (VISION)</h4>
                  <p className="text-gray-700 text-sm">
                    가치, 역할, 사명을 명확히 하고 장기 목표를 설정합니다. 각 목표별로 
                    구체적인 실행 계획을 세우세요.
                  </p>
                </div>
                <div className="border-l-4 border-point-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">월간 뷰 (MONTHLY)</h4>
                  <p className="text-gray-700 text-sm">
                    한 달 전체의 일정을 캘린더 형식으로 확인합니다. 중요한 날짜를 클릭하여 
                    일간 뷰로 이동할 수 있습니다.
                  </p>
                </div>
                <div className="border-l-4 border-point-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">주간 뷰 (주간 컴파스)</h4>
                  <p className="text-gray-700 text-sm">
                    주간 목표를 신체, 업무, 개인, 정신 4가지 영역으로 나누어 설정합니다. 
                    역할별 목표도 함께 관리하세요.
                  </p>
                </div>
                <div className="border-l-4 border-point-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">일간 뷰</h4>
                  <p className="text-gray-700 text-sm">
                    매일 사용하는 메인 화면입니다. 오늘의 목표, 우선순위 할 일(A/B/C), 
                    시간별 일정표, 메모를 작성하세요.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-point-blue-500" />
                할 일 관리 팁
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span><strong>A 우선순위:</strong> 반드시 오늘 완료해야 할 중요한 일</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span><strong>B 우선순위:</strong> 가능하면 오늘 완료하면 좋은 일</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span><strong>C 우선순위:</strong> 나중에 해도 되는 일</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>할 일을 완료하면 체크박스를 클릭하여 진행률을 추적하세요</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideView;

