import React from 'react';
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';
import dayjs from 'dayjs';
import { getDailyData } from './db';

// PDF 스타일 정의
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    paddingBottom: 10,
    borderBottom: '2 solid #000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1a8cff',
  },
  text: {
    fontSize: 11,
    marginBottom: 5,
    lineHeight: 1.5,
  },
  todoItem: {
    fontSize: 11,
    marginBottom: 4,
    paddingLeft: 10,
  },
  scheduleItem: {
    fontSize: 11,
    marginBottom: 4,
    paddingLeft: 10,
  },
  notes: {
    fontSize: 11,
    lineHeight: 1.5,
    marginTop: 5,
  },
});

// 일간 플래너 PDF 생성
export async function generateDailyPDF(date) {
  const dateStr = dayjs(date).format('YYYY-MM-DD');
  const data = await getDailyData(dateStr);

  const formattedDate = dayjs(date).format('YYYY년 M월 D일 dddd');

  const DailyDocument = ({ data, date }) => (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>일간 플래너</Text>
          <Text style={styles.date}>{date}</Text>
        </View>

        {data && (
          <>
            {data.goals && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>오늘의 목표</Text>
                <Text style={styles.text}>{data.goals}</Text>
              </View>
            )}

            {data.todos && data.todos.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>할 일 목록</Text>
                {data.todos.map((todo, index) => (
                  <Text key={index} style={styles.todoItem}>
                    {todo.completed ? '✓' : '○'} [{todo.priority}] {todo.text}
                  </Text>
                ))}
              </View>
            )}

            {(data.schedule?.am?.length > 0 || data.schedule?.pm?.length > 0) && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>일정표</Text>
                {data.schedule.am?.map((item, index) => (
                  <Text key={index} style={styles.scheduleItem}>
                    AM {item.time} - {item.text}
                  </Text>
                ))}
                {data.schedule.pm?.map((item, index) => (
                  <Text key={index} style={styles.scheduleItem}>
                    PM {item.time} - {item.text}
                  </Text>
                ))}
              </View>
            )}

            {data.notes && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>오늘의 기록사항</Text>
                <Text style={styles.notes}>{data.notes}</Text>
              </View>
            )}
          </>
        )}

        {!data && (
          <Text style={styles.text}>이 날짜의 데이터가 없습니다.</Text>
        )}
      </Page>
    </Document>
  );

  const blob = await pdf(<DailyDocument data={data} date={formattedDate} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `플래너_${dateStr}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

