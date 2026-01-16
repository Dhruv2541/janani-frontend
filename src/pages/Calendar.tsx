import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import MobileFrame from '@/components/MobileFrame';
import BottomNav from '@/components/BottomNav';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Calendar = () => {
  const { userDetails } = useAuth();
  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const appointments = [
    { day: 15, title: 'Doctor Checkup', time: '10:00 AM' },
    { day: 22, title: 'Ultrasound', time: '2:00 PM' },
    { day: 28, title: 'Blood Test', time: '9:00 AM' },
  ];

  return (
    <MobileFrame>
      <div className="min-h-[844px] flex flex-col relative" style={{ backgroundColor: '#3B9B8F' }}>
        <div className="pt-14 pb-5 px-6">
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Calendar
          </h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Track your appointments
          </p>
        </div>

        <div className="flex-1 rounded-t-[2rem] px-5 py-5 overflow-y-auto pb-28" style={{ backgroundColor: '#F8F6F3' }}>
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(59, 155, 143, 0.1)' }}>
              <ChevronLeft className="w-5 h-5" style={{ color: '#3B9B8F' }} />
            </button>
            <h2 className="text-lg font-semibold" style={{ color: '#1F2937' }}>{currentMonth}</h2>
            <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(59, 155, 143, 0.1)' }}>
              <ChevronRight className="w-5 h-5" style={{ color: '#3B9B8F' }} />
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-xs font-medium py-2" style={{ color: '#6B7280' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-6">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {days.map(day => {
              const isToday = day === currentDate.getDate();
              const hasAppointment = appointments.some(apt => apt.day === day);
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-full flex items-center justify-center text-sm relative ${isToday ? 'font-bold' : ''}`}
                  style={{
                    backgroundColor: isToday ? '#3B9B8F' : 'transparent',
                    color: isToday ? 'white' : '#1F2937',
                  }}
                >
                  {day}
                  {hasAppointment && (
                    <div className="absolute bottom-1 w-1 h-1 rounded-full" style={{ backgroundColor: '#E8847C' }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Upcoming Appointments */}
          <h3 className="text-base font-semibold mb-3" style={{ color: '#1F2937' }}>Upcoming Appointments</h3>
          <div className="space-y-2">
            {appointments.map((apt, index) => (
              <div key={index} className="p-4 rounded-xl flex items-center gap-3" style={{ backgroundColor: 'white' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#E8F5F3' }}>
                  <span className="font-bold" style={{ color: '#3B9B8F' }}>{apt.day}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium" style={{ color: '#1F2937' }}>{apt.title}</p>
                  <p className="text-sm" style={{ color: '#6B7280' }}>{apt.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BottomNav />
      </div>
    </MobileFrame>
  );
};

export default Calendar;
