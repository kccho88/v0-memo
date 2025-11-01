import React from 'react';
import { Info, Calendar, Target, FileText, Database } from 'lucide-react';

const InfoView = () => {
  return (
    <div className="w-full h-full bg-ivory-50">
      <div className="container mx-auto px-4 md:px-8 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Info size={32} className="text-point-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900">정보</h2>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar size={20} className="text-point-blue-500" />
                앱 소개
              </h3>
              <p className="text-gray-700 leading-relaxed">
                폼탈 Diary는 프랭클린 플래너 스타일의 다이어리 앱입니다. 
                일간, 주간, 월간, 연간 뷰를 통해 체계적으로 일정을 관리하고 
                목표를 설정할 수 있습니다. 모든 데이터는 브라우저에 로컬로 저장되어 
                안전하게 보관됩니다.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target size={20} className="text-point-blue-500" />
                주요 기능
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>일간 플래너: 목표, 할 일, 일정표, 메모를 한 페이지에서 관리</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>주간 컴파스: 주간 목표 설정 및 역할별 계획 수립</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>월간/연간 캘린더: 전체 일정을 한눈에 확인</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>비전 설정: 장기 목표와 실행 계획 수립</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>검색 기능: 날짜 및 키워드로 과거 기록 검색</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-point-blue-500 mt-1">•</span>
                  <span>PDF 내보내기: 플래너를 PDF로 저장</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Database size={20} className="text-point-blue-500" />
                데이터 저장
              </h3>
              <p className="text-gray-700 leading-relaxed">
                모든 데이터는 브라우저의 IndexedDB에 저장됩니다. 서버 없이 완전히 로컬에서 
                동작하며, 브라우저 데이터를 삭제하지 않는 한 모든 기록이 유지됩니다.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText size={20} className="text-point-blue-500" />
                사용 방법
              </h3>
              <ol className="space-y-3 text-gray-700 list-decimal list-inside">
                <li>상단 네비게이션에서 원하는 뷰를 선택하세요.</li>
                <li>일간 뷰에서 오늘의 목표와 할 일을 작성하세요.</li>
                <li>할 일을 완료하면 체크박스를 클릭하세요.</li>
                <li>주간/월간 뷰에서 전체 일정을 확인하세요.</li>
                <li>비전 페이지에서 장기 목표를 설정하세요.</li>
                <li>검색 아이콘을 클릭하여 과거 기록을 검색하세요.</li>
              </ol>
            </section>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                © 2026 폼탈 Diary | MAKE TOMORROW BETTER THAN TODAY
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoView;

