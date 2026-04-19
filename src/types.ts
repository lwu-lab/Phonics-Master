export interface Task {
  id: string;
  title: string;
  duration: string;
  description: string;
}

export interface DayPlan {
  day: number;
  week: number;
  title: string;
  objective: string;
  videoTitle: string;
  videoUrl: string;
  tasks: Task[];
  wordList: string[];
  focusNotes?: string;
  isReviewDay?: boolean;
}

export const DAILY_ROUTINE: Task[] = [
  { id: 'segmenting', title: '听音/拆音 (5m)', duration: '5 min', description: '例如把 cat 拆成 /k/ /æ/ /t/，把 /sh/ /i/ /p/ 合成 ship。' },
  { id: 'video', title: '看主线 Phonics 视频 (15m)', duration: '15 min', description: '认真观看今日主线课程视频。' },
  { id: 'reading', title: '大声拼读单词 (15m)', duration: '15 min', description: '不要默读，直接出声，感受肌肉记忆。' },
  { id: 'writing', title: '听写/默写 (10m)', duration: '10 min', description: '听自己念，闭眼或默想，写下单词。' },
  { id: 'recording', title: '录音对比 (5-10m)', duration: '5-10 min', description: '用手机录 5-10 个词，对照原音检查嘴型和发音。' },
];
