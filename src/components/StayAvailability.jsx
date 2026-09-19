import React from 'react';
import { Icon } from './Icon';

const october = ['', '', '', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31'];
const november = ['', '', '', '', '', '', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'];

function CalendarMonth({ title, days, selected }) { return <div className="month"><h3>{title}</h3><div className="weekdays">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div><div className="calendar-days">{days.map((day, index) => <button key={`${day}-${index}`} className={selected.includes(day) ? 'selected-date' : ''} disabled={!day}>{day}</button>)}</div></div>; }

export function StayAvailability() { return <section className="availability-section"><h2>5 nights in Candolim</h2><p className="date-range">18 Oct 2026 - 23 Oct 2026</p><div className="calendar-layout"><button className="calendar-arrow" aria-label="Previous month">‹</button><CalendarMonth title="October 2026" days={october} selected={['18', '23']}/><CalendarMonth title="November 2026" days={november} selected={[]}/><button className="calendar-arrow" aria-label="Next month">›</button></div><div className="calendar-footer"><Icon name="calendar" size={22}/><button><u>Clear dates</u></button></div></section>; }
