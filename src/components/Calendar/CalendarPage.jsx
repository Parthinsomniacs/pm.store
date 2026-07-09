import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { useState } from "react";

const events = [
  { id: 1, title: "Team Standup", time: "9:00 AM - 9:30 AM", type: "meeting", color: "bg-blue-500" },
  { id: 2, title: "Product Review", time: "11:00 AM - 12:00 PM", type: "review", color: "bg-purple-500" },
  { id: 3, title: "Client Call - Tech Corp", time: "2:00 PM - 3:00 PM", type: "call", color: "bg-emerald-500" },
  { id: 4, title: "Design Sprint", time: "3:30 PM - 5:00 PM", type: "workshop", color: "bg-orange-500" },
  { id: 5, title: "Weekly Report Due", time: "5:00 PM", type: "deadline", color: "bg-red-500" },
];

const upcomingEvents = [
  { id: 1, title: "Marketing Strategy Meeting", date: "Tomorrow", time: "10:00 AM", location: "Conference Room A" },
  { id: 2, title: "Q1 Budget Review", date: "Jan 18", time: "2:00 PM", location: "Virtual" },
  { id: 3, title: "Product Launch Prep", date: "Jan 20", time: "9:00 AM", location: "Main Office" },
  { id: 4, title: "Team Building Event", date: "Jan 22", time: "4:00 PM", location: "Rooftop Lounge" },
];

const CalendarPage = () => {
  const [currentMonth] = useState("January 2024");

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Calendar</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your schedule and events</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">+ Add Event</button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="xl:col-span-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{currentMonth}</h3>
            <div className="flex items-center space-x-2">
              <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-300" /></button>
              <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-300" /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-slate-500 dark:text-slate-400 py-2">{day}</div>
            ))}
            {/* Empty cells for first day offset (Monday start) */}
            <div></div>
            {days.map((day) => (
              <div key={day} className={`text-center py-3 text-sm rounded-lg cursor-pointer transition-all ${day === 15 ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Today's Events */}
        <div className="space-y-6">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Today's Events</h3>
            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className={`w-1 h-10 rounded-full ${event.color}`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{event.title}</p>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500 dark:text-slate-400">{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Upcoming</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">{event.title}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center space-x-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="text-xs text-slate-500 dark:text-slate-400">{event.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
