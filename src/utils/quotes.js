// 오늘의 명언 데이터베이스
export const quotes = [
  {
    text: "생각하는 것이 인생의 소금이라면 희망과 꿈은 인생의 사랑이다. 꿈이 없다면 인생은 쓰다.",
    author: "바론 리튼"
  },
  {
    text: "오늘 할 수 있는 일에 전력을 다하라. 그러면 내일은 전보다 더 나은 하루가 될 것이다.",
    author: "벤자민 프랭클린"
  },
  {
    text: "성공은 준비된 자에게 찾아오는 기회다.",
    author: "루이 파스퇴르"
  },
  {
    text: "시간은 가장 귀중한 자원이다. 그것을 소중히 사용하라.",
    author: "스티브 잡스"
  },
  {
    text: "작은 일이라도 열정을 가지고 하면 큰 성취로 이어진다.",
    author: "빈센트 반 고흐"
  },
  {
    text: "목표를 세우는 것보다 중요한 것은 그 목표를 달성하기 위한 계획을 세우는 것이다.",
    author: "빈스 롬바디"
  },
  {
    text: "어제는 역사, 내일은 수수께끼, 오늘은 선물이다.",
    author: "엘리너 루즈벨트"
  },
  {
    text: "당신이 할 수 있다고 믿든 할 수 없다고 믿든, 당신의 믿음은 옳다.",
    author: "헨리 포드"
  },
  {
    text: "성공은 최종적인 것이 아니라, 실패는 치명적인 것이 아니다. 계속 도전하는 용기가 중요하다.",
    author: "윈스턴 처칠"
  },
  {
    text: "미래는 내가 무엇을 하는가에 달려있다.",
    author: "마하트마 간디"
  }
];

// 오늘의 명언 가져오기 (날짜 기반)
export function getTodaysQuote() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  return quotes[dayOfYear % quotes.length];
}

