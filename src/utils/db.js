import { openDB } from 'idb';

// 데이터베이스 초기화
const DB_NAME = 'PlannerDB';
const DB_VERSION = 1;

// 스토어 이름들
export const STORES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
  VISION: 'vision',
  GOALS: 'goals',
};

// 데이터베이스 열기
export async function openDatabase() {
  return await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 일간 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.DAILY)) {
        const dailyStore = db.createObjectStore(STORES.DAILY, { keyPath: 'id', autoIncrement: true });
        dailyStore.createIndex('date', 'date', { unique: true });
      }

      // 주간 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.WEEKLY)) {
        const weeklyStore = db.createObjectStore(STORES.WEEKLY, { keyPath: 'id', autoIncrement: true });
        weeklyStore.createIndex('weekStart', 'weekStart', { unique: true });
      }

      // 월간 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.MONTHLY)) {
        db.createObjectStore(STORES.MONTHLY, { keyPath: 'id', autoIncrement: true });
      }

      // 연간 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.YEARLY)) {
        db.createObjectStore(STORES.YEARLY, { keyPath: 'year' });
      }

      // 비전 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.VISION)) {
        db.createObjectStore(STORES.VISION, { keyPath: 'id', autoIncrement: true });
      }

      // 목표 데이터 스토어
      if (!db.objectStoreNames.contains(STORES.GOALS)) {
        db.createObjectStore(STORES.GOALS, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
}

// 일간 데이터 저장
export async function saveDailyData(date, data) {
  const db = await openDatabase();
  const tx = db.transaction(STORES.DAILY, 'readwrite');
  const store = tx.objectStore(STORES.DAILY);
  const index = store.index('date');
  
  const existing = await index.get(date);
  if (existing) {
    await store.put({ ...existing, ...data, date });
  } else {
    await store.add({ ...data, date });
  }
  await tx.done;
}

// 일간 데이터 가져오기
export async function getDailyData(date) {
  const db = await openDatabase();
  const tx = db.transaction(STORES.DAILY, 'readonly');
  const store = tx.objectStore(STORES.DAILY);
  const index = store.index('date');
  return await index.get(date);
}

// 모든 일간 데이터 가져오기 (검색용)
export async function getAllDailyData() {
  const db = await openDatabase();
  const tx = db.transaction(STORES.DAILY, 'readonly');
  const store = tx.objectStore(STORES.DAILY);
  return await store.getAll();
}

// 주간 데이터 저장
export async function saveWeeklyData(weekStart, data) {
  const db = await openDatabase();
  const tx = db.transaction(STORES.WEEKLY, 'readwrite');
  const store = tx.objectStore(STORES.WEEKLY);
  const index = store.index('weekStart');
  
  const existing = await index.get(weekStart);
  if (existing) {
    await store.put({ ...existing, ...data, weekStart });
  } else {
    await store.add({ ...data, weekStart });
  }
  await tx.done;
}

// 주간 데이터 가져오기
export async function getWeeklyData(weekStart) {
  const db = await openDatabase();
  const tx = db.transaction(STORES.WEEKLY, 'readonly');
  const store = tx.objectStore(STORES.WEEKLY);
  const index = store.index('weekStart');
  return await index.get(weekStart);
}

// 비전 데이터 저장
export async function saveVisionData(data) {
  const db = await openDatabase();
  const tx = db.transaction(STORES.VISION, 'readwrite');
  const store = tx.objectStore(STORES.VISION);
  
  const all = await store.getAll();
  if (all.length > 0) {
    await store.put({ ...all[0], ...data });
  } else {
    await store.add(data);
  }
  await tx.done;
}

// 비전 데이터 가져오기
export async function getVisionData() {
  const db = await openDatabase();
  const tx = db.transaction(STORES.VISION, 'readonly');
  const store = tx.objectStore(STORES.VISION);
  const all = await store.getAll();
  return all.length > 0 ? all[0] : null;
}

