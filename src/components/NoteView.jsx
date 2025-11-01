import React from 'react';
import { FileText } from 'lucide-react';

const NoteView = () => {
  return (
    <div className="w-full h-full bg-ivory-50">
      <div className="container mx-auto px-4 md:px-8 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <FileText size={32} className="text-point-blue-500" />
            <h2 className="text-3xl font-bold text-gray-900">노트</h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            노트 기능은 추후 업데이트될 예정입니다. 현재는 일간 뷰의 "오늘의 기록사항" 
            섹션을 사용하여 메모를 작성할 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NoteView;

