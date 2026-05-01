import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'speaking-tracker-state';

const SCHEDULE = [
  { day: 1, week: 1, weekTitle: 'Week 1: Foundation', input: 'Pause', output: 'News/X feed', constraint: 'Pause 1-2 วิ ทุก 2-3 ประโยค', framework: 'PREP' },
  { day: 2, week: 1, weekTitle: 'Week 1: Foundation', input: 'Opening', output: 'Concept tech ที่เพิ่งเรียน', constraint: 'ห้ามใช้ "แบบ", "อืม", "ก็คือ"', framework: 'X Dimensions' },
  { day: 3, week: 1, weekTitle: 'Week 1: Foundation', input: 'Specific details', output: 'ความเห็นในเรื่องอะไรก็ได้', constraint: 'ใส่ specific 3 อย่าง (ตัวเลข/ชื่อ/ปี)', framework: 'Trade-off' },
  { day: 4, week: 1, weekTitle: 'Week 1: Foundation', input: 'Transition', output: 'อธิบายเรื่องเดิมจาก Day 2', constraint: 'ใช้ "มี X มิติ..."', framework: 'SCQA' },
  { day: 5, week: 1, weekTitle: 'Week 1: Foundation', input: 'Ending', output: 'Storytelling จากชีวิต', constraint: 'Open + End ให้แน่น', framework: 'Storytelling' },
  { day: 6, week: 1, weekTitle: 'Week 1: Foundation', input: 'Tough Q handling', output: 'Argue ความเห็น 1 อัน', constraint: 'ลบ hedging ทั้งหมด', framework: 'Strong Opinion' },
  { day: 7, week: 1, weekTitle: 'Week 1: Foundation', input: 'Free choice', output: 'Free topic', constraint: 'รวม technique ทุกอัน', framework: 'เลือกเอง' },
  { day: 8, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Pause (deeper)', output: 'อธิบาย project ตัวเอง', constraint: 'Pause + ลด filler', framework: 'PREP' },
  { day: 9, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Opening hooks', output: 'อะไรที่กำลัง trend ใน tech', constraint: 'Opening แรงๆ ใน 10 วินาที', framework: 'SCQA' },
  { day: 10, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Concrete examples', output: 'อธิบาย concept ยากให้ง่าย', constraint: 'Specific 5 อย่าง', framework: 'First Principles' },
  { day: 11, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Smooth transitions', output: 'Pros/cons ของ tech ที่ใช้', constraint: 'Transition smooth + ลด filler', framework: 'Trade-off' },
  { day: 12, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Strong endings', output: 'เล่าเรื่องที่ทำให้คนคิด', constraint: 'Ending แบบ punch line', framework: 'Storytelling' },
  { day: 13, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Handling pushback', output: 'ตอบ counter-argument ในใจ', constraint: 'Strong opinion + acknowledge', framework: 'Strong Opinion' },
  { day: 14, week: 2, weekTitle: 'Week 2: Building Habit', input: 'Free observation', output: 'Sunday review', constraint: 'รวม + Stress test ครั้งที่ 1', framework: 'เลือกเอง' },
  { day: 15, week: 3, weekTitle: 'Week 3: Application', input: 'Naval Ravikant clip', output: 'เลียน rhythm + topic ตัวเอง', constraint: 'Pause game ระดับ pro', framework: 'PREP' },
  { day: 16, week: 3, weekTitle: 'Week 3: Application', input: 'Jensen Huang interview', output: 'Tech topic + specific numbers', constraint: 'ตัวเลข ≥ 5 ตัว', framework: 'X Dimensions' },
  { day: 17, week: 3, weekTitle: 'Week 3: Application', input: 'TEDxBangkok talk', output: 'Storytelling 3 นาที', constraint: 'Hook ใน 15 วินาทีแรก', framework: 'Storytelling' },
  { day: 18, week: 3, weekTitle: 'Week 3: Application', input: 'Steve Jobs Q&A', output: 'Mock Q&A ตอบคำถามยาก', constraint: 'ใช้ Bridge เมื่อไม่รู้', framework: 'The Bridge' },
  { day: 19, week: 3, weekTitle: 'Week 3: Application', input: 'Podcast debate', output: 'Argue + counter-argue ตัวเอง', constraint: 'Strong opinion, weakly held', framework: 'Strong Opinion' },
  { day: 20, week: 3, weekTitle: 'Week 3: Application', input: 'Lex Fridman pause game', output: 'อธิบาย philosophical idea', constraint: 'Pause นานก็ได้ ห้ามรีบ', framework: 'First Principles' },
  { day: 21, week: 3, weekTitle: 'Week 3: Application', input: 'Free + reflect', output: 'Sunday review week 3', constraint: 'Stress test ครั้งที่ 2', framework: 'เลือกเอง' },
  { day: 22, week: 4, weekTitle: 'Week 4: Stress Test', input: 'High-stakes interview', output: 'Mock สัมภาษณ์งาน', constraint: 'No filler, full clarity', framework: 'PREP + Bridge' },
  { day: 23, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Conference keynote', output: 'Mock present 5 นาที', constraint: 'SCQA structure', framework: 'SCQA' },
  { day: 24, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Panel discussion', output: 'Argue 1 stance ที่ unpopular', constraint: 'Strong opinion + เปิดใจ', framework: 'Strong Opinion' },
  { day: 25, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Sales pitch', output: 'Pitch project/idea ใน 90 วิ', constraint: 'Hook + value + ask', framework: 'SCQA' },
  { day: 26, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Hostile Q&A', output: 'ซ้อมรับ tough questions', constraint: 'Pause ก่อนตอบทุกครั้ง', framework: 'The Bridge' },
  { day: 27, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Free choice top tier', output: 'Combo ทุก technique', constraint: 'ทุก constraint รวม', framework: 'เลือกเอง' },
  { day: 28, week: 4, weekTitle: 'Week 4: Stress Test', input: 'Self-reflection', output: 'อัด vs Day 1 — เปรียบเทียบ', constraint: 'พูดเรื่องเดียวกับ Day 1', framework: 'PREP' },
  { day: 29, week: 5, weekTitle: 'Week 5: Integration', input: 'Wide-ranging topic', output: 'Pick hardest topic', constraint: 'Free flow ใช้ framework reflex', framework: 'Mix' },
  { day: 30, week: 5, weekTitle: 'Week 5: Integration', input: 'Final review', output: 'Final voice memo + plan ต่อ', constraint: 'รวมทุกบทเรียน', framework: 'Mix' },
];

const FRAMEWORKS = [
  { name: 'PREP', desc: 'Point → Reason → Example → Point', when: 'ใช้เมื่อ: แสดงความเห็น, debate, ตอบคำถาม' },
  { name: 'X Dimensions', desc: '"มันมี X มิติที่ต้องดู — A, B, C..."', when: 'ใช้เมื่อ: คำถาม "อันไหนดีกว่า", "X vs Y"' },
  { name: 'SCQA', desc: 'Situation → Complication → Question → Answer', when: 'ใช้เมื่อ: present, pitch, proposal' },
  { name: 'Trade-off Frame', desc: '"X ดีกว่า Y ใน [context A] แต่แย่กว่าใน [context B]"', when: 'ใช้เมื่อ: เปรียบเทียบ technology/approach' },
  { name: 'Strong Opinion, Weakly Held', desc: '"ผมคิดว่า X เพราะ Y · Unless Z แล้วมุมจะเปลี่ยน"', when: 'ใช้เมื่อ: meeting, discussion' },
  { name: 'First Principles', desc: '"จริงๆ แล้ว [X] คืออะไร — มันคือ [definition] ฉะนั้น..."', when: 'ใช้เมื่อ: reframe การสนทนาที่ผิวเผิน' },
  { name: 'The Bridge', desc: 'Acknowledge → Bridge → Deliver สิ่งที่รู้จริง', when: 'ใช้เมื่อ: เจอคำถามที่ไม่รู้คำตอบ' },
];

const EMPTY_FORM = {
  topic: '',
  confidence: null,
  clarity: null,
  fillerCount: 0,
  win: '',
  leak: '',
  tomorrow: '',
};

function readStoredState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { records: {} };

    const parsed = JSON.parse(saved);
    return { records: parsed.records ?? {} };
  } catch {
    return { records: {} };
  }
}

function getActiveStreak(records) {
  const days = Object.keys(records)
    .map(Number)
    .sort((a, b) => b - a);

  if (days.length === 0) return 0;

  let streak = 1;
  for (let i = 1; i < days.length; i += 1) {
    if (days[i - 1] - days[i] === 1) streak += 1;
    else break;
  }
  return streak;
}

function getCurrentDayNumber(records) {
  return Math.min(Object.keys(records).length + 1, 30);
}

function getChartHeight(value, max, inverse = false) {
  if (inverse) return Math.max(8, ((max - value) / max) * 60 + 8);
  return Math.max(8, (value / max) * 60);
}

export default function App() {
  const [state, setState] = useState(readStoredState);
  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedDay, setSelectedDay] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const records = state.records;
  const selectedDayData = SCHEDULE.find((day) => day.day === selectedDay);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const weeks = useMemo(() => {
    return SCHEDULE.reduce((acc, day) => {
      if (!acc[day.week]) acc[day.week] = { title: day.weekTitle, days: [] };
      acc[day.week].days.push(day);
      return acc;
    }, {});
  }, []);

  const stats = useMemo(() => {
    const recordList = Object.values(records);
    const completed = recordList.length;
    const avgConfidence = completed
      ? (recordList.reduce((sum, record) => sum + (record.confidence || 0), 0) / completed).toFixed(1)
      : '—';
    const avgFiller = completed
      ? (recordList.reduce((sum, record) => sum + (record.fillerCount || 0), 0) / completed).toFixed(1)
      : '—';

    return {
      completed,
      streak: getActiveStreak(records),
      avgConfidence,
      avgFiller,
    };
  }, [records]);

  const currentDay = getCurrentDayNumber(records);
  const completedPercent = Math.round((stats.completed / 30) * 100);

  function openDay(day) {
    const record = records[day] ?? EMPTY_FORM;
    setSelectedDay(day);
    setForm({
      topic: record.topic ?? '',
      confidence: record.confidence ?? null,
      clarity: record.clarity ?? null,
      fillerCount: record.fillerCount ?? 0,
      win: record.win ?? '',
      leak: record.leak ?? '',
      tomorrow: record.tomorrow ?? '',
    });
  }

  function closeModal() {
    setSelectedDay(null);
    setForm(EMPTY_FORM);
  }

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function adjustFiller(delta) {
    setForm((current) => ({
      ...current,
      fillerCount: Math.max(0, current.fillerCount + delta),
    }));
  }

  function saveDay() {
    if (!selectedDay) return;
    if (!form.confidence || !form.clarity) {
      window.alert('กรุณาให้คะแนน Confidence และ Clarity ก่อนบันทึก');
      return;
    }

    setState((current) => ({
      ...current,
      records: {
        ...current.records,
        [selectedDay]: {
          topic: form.topic.trim(),
          confidence: form.confidence,
          clarity: form.clarity,
          fillerCount: form.fillerCount,
          win: form.win.trim(),
          leak: form.leak.trim(),
          tomorrow: form.tomorrow.trim(),
          savedAt: new Date().toISOString(),
        },
      },
    }));
    closeModal();
  }

  function deleteDay() {
    if (!selectedDay) return;
    if (!window.confirm(`ลบบันทึกของ Day ${selectedDay}?`)) return;

    setState((current) => {
      const nextRecords = { ...current.records };
      delete nextRecords[selectedDay];
      return { ...current, records: nextRecords };
    });
    closeModal();
  }

  function resetAll() {
    if (!window.confirm('ลบข้อมูลทั้งหมด? (กดยืนยันเพื่อ reset)')) return;
    if (!window.confirm('แน่ใจ? ข้อมูลทั้งหมดจะหายและกู้กลับไม่ได้')) return;
    setState({ records: {} });
  }

  return (
    <div className="container">
      <header>
        <h1>30-Day Speaking Practice</h1>
        <div className="subtitle">12-Minute Daily Protocol · บันทึก track progress</div>
      </header>

      <section className="stats-row" aria-label="Practice stats">
        <StatCard label="Days Completed" value={`${stats.completed}/30`} accent />
        <StatCard label="Current Streak" value={stats.streak} />
        <StatCard label="Avg Confidence" value={stats.avgConfidence} />
        <StatCard label="Avg Filler Words" value={stats.avgFiller} />
      </section>

      <nav className="tabs" aria-label="Tracker tabs">
        {['schedule', 'progress', 'reviews', 'frameworks'].map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(tab)}
          >
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      {activeTab === 'schedule' && (
        <ScheduleTab weeks={weeks} records={records} currentDay={currentDay} onOpenDay={openDay} />
      )}

      {activeTab === 'progress' && (
        <ProgressTab completedPercent={completedPercent} records={records} />
      )}

      {activeTab === 'reviews' && <ReviewsTab records={records} />}

      {activeTab === 'frameworks' && <FrameworksTab />}

      <div className="footer-actions">
        <button className="reset-btn" type="button" onClick={resetAll}>
          Reset All Data
        </button>
      </div>

      {selectedDayData && (
        <DayModal
          dayData={selectedDayData}
          form={form}
          hasRecord={Boolean(records[selectedDay])}
          onChange={updateForm}
          onAdjustFiller={adjustFiller}
          onClose={closeModal}
          onDelete={deleteDay}
          onSave={saveDay}
        />
      )}
    </div>
  );
}

function StatCard({ label, value, accent = false }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className={`stat-value ${accent ? 'accent' : ''}`}>{value}</div>
    </div>
  );
}

function ScheduleTab({ weeks, records, currentDay, onOpenDay }) {
  return (
    <div className="tab-content active">
      {Object.entries(weeks).map(([weekNumber, week]) => {
        const completed = week.days.filter((day) => records[day.day]).length;

        return (
          <section className="week-section" key={weekNumber}>
            <div className="week-header">
              <div className="week-title">{week.title}</div>
              <div className="week-progress">{completed}/{week.days.length} วัน</div>
            </div>
            <div className="day-grid">
              {week.days.map((day) => {
                const isDone = Boolean(records[day.day]);
                const isToday = day.day === currentDay && !isDone;

                return (
                  <button
                    className={`day-card ${isDone ? 'completed' : ''} ${isToday ? 'today' : ''}`}
                    key={day.day}
                    type="button"
                    onClick={() => onOpenDay(day.day)}
                  >
                    <span className="day-num">Day {day.day}</span>
                    <span className="day-focus">{day.framework}</span>
                    {isDone && <span className="day-check">✓</span>}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function ProgressTab({ completedPercent, records }) {
  return (
    <div className="tab-content active">
      <section className="progress-section">
        <div className="progress-title">Overall Progress</div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-label">
            <span>30-Day Completion</span>
            <span>{completedPercent}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${completedPercent}%` }} />
          </div>
        </div>
      </section>

      <Chart title="Confidence (1-10) · ตลอด 30 วัน" records={records} field="confidence" max={10} />
      <Chart title="Filler Word Count · ลดลงเรื่อยๆ คือดี" records={records} field="fillerCount" inverse />
      <Chart title="Clarity Rating (1-10)" records={records} field="clarity" max={10} />
    </div>
  );
}

function Chart({ title, records, field, max, inverse = false }) {
  const actualMax = max ?? Math.max(
    5,
    ...Array.from({ length: 30 }, (_, index) => records[index + 1]?.[field] ?? 0),
  );

  return (
    <section className="progress-section">
      <div className="progress-title">{title}</div>
      <div className="chart-row">
        {Array.from({ length: 30 }, (_, index) => {
          const day = index + 1;
          const value = records[day]?.[field];
          const hasData = value !== undefined && value !== null;
          const height = hasData ? getChartHeight(value, actualMax, inverse) : 4;

          return (
            <div
              className={`chart-bar ${hasData ? 'has-data' : ''}`}
              key={day}
              style={{ height }}
              title={hasData ? `Day ${day}: ${value}` : `Day ${day}: ไม่มีข้อมูล`}
            />
          );
        })}
      </div>
    </section>
  );
}

function ReviewsTab({ records }) {
  const reviewEntries = Object.entries(records).sort((a, b) => Number(b[0]) - Number(a[0]));

  if (reviewEntries.length === 0) {
    return (
      <div className="tab-content active">
        <div className="empty-state">
          ยังไม่มีบันทึก
          <br />
          เริ่มจาก Day 1 ใน tab Schedule
        </div>
      </div>
    );
  }

  return (
    <div className="tab-content active">
      {reviewEntries.map(([day, record]) => (
        <article className="review-entry" key={day}>
          <div className="review-day">Day {day}{record.topic ? ` · ${record.topic}` : ''}</div>
          <div className="review-line">
            <strong>Confidence:</strong> {record.confidence}/10 · <strong>Clarity:</strong> {record.clarity}/10 · <strong>Filler:</strong> {record.fillerCount}
          </div>
          {record.win && <div className="review-line"><strong>Win:</strong> {record.win}</div>}
          {record.leak && <div className="review-line"><strong>Leak:</strong> {record.leak}</div>}
          {record.tomorrow && <div className="review-line"><strong>Tomorrow:</strong> {record.tomorrow}</div>}
        </article>
      ))}
    </div>
  );
}

function FrameworksTab() {
  return (
    <div className="tab-content active">
      {FRAMEWORKS.map((framework) => (
        <article className="framework-card" key={framework.name}>
          <div className="framework-name">{framework.name}</div>
          <div className="framework-desc">{framework.desc}</div>
          <div className="framework-when">{framework.when}</div>
        </article>
      ))}
    </div>
  );
}

function DayModal({ dayData, form, hasRecord, onChange, onAdjustFiller, onClose, onDelete, onSave }) {
  return (
    <div className="modal-overlay active" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="day-modal-title">
        <div className="modal-header">
          <div>
            <div className="modal-title" id="day-modal-title">Day {dayData.day}</div>
            <div className="modal-subtitle">{dayData.weekTitle}</div>
          </div>
          <button className="close-btn" type="button" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="briefing">
          <BriefingRow label="Input (3min):">
            ดู clip — สังเกต <strong>{dayData.input}</strong>
          </BriefingRow>
          <BriefingRow label="Output (5min):">{dayData.output}</BriefingRow>
          <BriefingRow label="Constraint:"><strong>{dayData.constraint}</strong></BriefingRow>
          <BriefingRow label="Framework:"><strong>{dayData.framework}</strong></BriefingRow>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="topic">Topic ที่พูด</label>
          <input
            id="topic"
            type="text"
            value={form.topic}
            onChange={(event) => onChange('topic', event.target.value)}
            placeholder="เช่น: AI จะเปลี่ยน frontend dev ยังไง"
          />
        </div>

        <RatingField
          label="Confidence (พูดมั่นใจแค่ไหน) — 1 ถึง 10"
          value={form.confidence}
          onChange={(value) => onChange('confidence', value)}
        />

        <RatingField
          label="Clarity (ความคิดเธอชัดมั้ยตอนพูด) — 1 ถึง 10"
          value={form.clarity}
          onChange={(value) => onChange('clarity', value)}
        />

        <div className="form-group">
          <label className="form-label" htmlFor="filler-count">จำนวน Filler Words ("แบบ", "อืม", "ก็คือ") ที่นับได้</label>
          <div className="counter-row">
            <button className="counter-btn" type="button" onClick={() => onAdjustFiller(-1)}>−</button>
            <div className="counter-value">{form.fillerCount}</div>
            <button className="counter-btn" type="button" onClick={() => onAdjustFiller(1)}>+</button>
            <input
              id="filler-count"
              className="counter-input"
              type="number"
              min="0"
              value={form.fillerCount}
              onChange={(event) => onChange('fillerCount', Math.max(0, Number(event.target.value) || 0))}
              placeholder="หรือพิมพ์"
            />
          </div>
        </div>

        <TextAreaField
          label="Win — อะไรที่ดีขึ้นจากเมื่อวาน"
          value={form.win}
          onChange={(value) => onChange('win', value)}
          placeholder="เช่น: pause ได้ระหว่างประโยค, ไม่ใช้ 'แบบ' เยอะเหมือนเดิม"
        />
        <TextAreaField
          label="Leak — อะไรที่ยัง slip"
          value={form.leak}
          onChange={(value) => onChange('leak', value)}
          placeholder="เช่น: ตอนจบประโยค trail off, hedging เยอะ ('ผมว่า...', 'น่าจะ...')"
        />
        <TextAreaField
          label="Tomorrow — พรุ่งนี้จะเน้นแก้ 1 อย่างไหน"
          value={form.tomorrow}
          onChange={(value) => onChange('tomorrow', value)}
          placeholder="เช่น: เน้นจบประโยคให้แน่น"
        />

        <button className="save-btn" type="button" onClick={onSave}>บันทึก</button>
        {hasRecord && (
          <button className="secondary-btn" type="button" onClick={onDelete}>
            ลบบันทึกของวันนี้
          </button>
        )}
      </div>
    </div>
  );
}

function BriefingRow({ label, children }) {
  return (
    <div className="briefing-row">
      <div className="briefing-label">{label}</div>
      <div className="briefing-value">{children}</div>
    </div>
  );
}

function RatingField({ label, value, onChange }) {
  return (
    <div className="form-group">
      <div className="form-label">{label}</div>
      <div className="rating-row">
        {Array.from({ length: 10 }, (_, index) => index + 1).map((rating) => (
          <button
            className={`rating-btn ${value === rating ? 'selected' : ''}`}
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
          >
            {rating}
          </button>
        ))}
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <div className="form-group">
      <label className="form-label">
        {label}
        <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      </label>
    </div>
  );
}
