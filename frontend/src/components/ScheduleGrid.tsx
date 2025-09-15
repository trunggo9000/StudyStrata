import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User } from "lucide-react";

interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  location: string;
  startTime: string;
  endTime: string;
  days: string[];
  credits: number;
  difficulty: "easy" | "medium" | "hard";
  type: "core" | "elective" | "ge" | "math" | "science";
}

interface ScheduleGridProps {
  courses: Course[];
  title?: string;
  scheduleDays?: number;
}

const mockCourses: Course[] = [
  {
    id: "1",
    code: "CS31",
    name: "Introduction to Computer Science I",
    instructor: "Dr. Smith",
    location: "Boelter 5420",
    startTime: "09:00",
    endTime: "10:50",
    days: ["M", "W", "F"],
    credits: 4,
    difficulty: "medium",
    type: "core"
  },
  {
    id: "2", 
    code: "MATH31A",
    name: "Differential and Integral Calculus",
    instructor: "Prof. Johnson",
    location: "MS 6221",
    startTime: "11:00",
    endTime: "12:50",
    days: ["T", "R"],
    credits: 4,
    difficulty: "medium",
    type: "math"
  },
  {
    id: "3",
    code: "ENGCOMP3",
    name: "English Composition 3",
    instructor: "Dr. Williams",
    location: "Humanities A65",
    startTime: "14:00", 
    endTime: "15:50",
    days: ["M", "W"],
    credits: 4,
    difficulty: "easy",
    type: "ge"
  },
  {
    id: "4",
    code: "PHYSICS1A",
    name: "Physics for Scientists and Engineers: Mechanics",
    instructor: "Prof. Chen",
    location: "Physics 1200",
    startTime: "13:00",
    endTime: "14:50", 
    days: ["T", "R"],
    credits: 4,
    difficulty: "hard",
    type: "science"
  }
];

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", 
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
];

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const dayAbbr = ["M", "T", "W", "R", "F"];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "easy": return "bg-success text-success-foreground";
    case "medium": return "bg-warning text-warning-foreground";
    case "hard": return "bg-destructive text-destructive-foreground";
    default: return "bg-muted";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "core": return "bg-primary text-primary-foreground";
    case "elective": return "bg-secondary text-secondary-foreground";
    case "ge": return "bg-accent text-accent-foreground";
    case "math": return "bg-indigo-500 text-white";
    case "science": return "bg-teal-500 text-white";
    default: return "bg-muted";
  }
};

const ScheduleGrid = ({ courses, title = "Weekly Schedule", scheduleDays = 5 }: ScheduleGridProps) => {
  // Always use provided courses if available, only use mock as absolute fallback
  const displayCourses = courses || mockCourses;
  const getCoursesForSlot = (day: string, time: string) => {
    return displayCourses.filter(course => {
      if (!course.days.includes(day)) return false;
      
      const slotTime = parseInt(time.replace(":", ""));
      const courseStart = parseInt(course.startTime.replace(":", ""));
      const courseEnd = parseInt(course.endTime.replace(":", ""));
      
      // Show course in all time slots it occupies (start time through end time)
      return slotTime >= courseStart && slotTime < courseEnd;
    });
  };

  const getDurationInSlots = (startTime: string, endTime: string) => {
    const start = parseInt(startTime.replace(":", ""));
    const end = parseInt(endTime.replace(":", ""));
    return Math.ceil((end - start) / 100);
  };

  const displayWeekdays = weekdays.slice(0, scheduleDays);
  const displayDayAbbr = dayAbbr.slice(0, scheduleDays);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className={`grid gap-1 min-w-[800px]`} style={{ gridTemplateColumns: `120px repeat(${scheduleDays}, 1fr)` }}>
            {/* Header row */}
            <div className="p-2 font-semibold text-center border-b">Time</div>
            {displayWeekdays.map((day, index) => (
              <div key={day} className="p-2 font-semibold text-center border-b">
                {day}
                <div className="text-xs text-muted-foreground mt-1">{displayDayAbbr[index]}</div>
              </div>
            ))}
            
            {/* Time slots */}
            {timeSlots.map(time => (
              <div key={time} className="contents">
                <div className="p-2 text-sm font-medium text-center border-r bg-muted/30">
                  {time}
                </div>
                {displayDayAbbr.map(day => {
                  const coursesInSlot = getCoursesForSlot(day, time);
                  return (
                    <div key={`${day}-${time}`} className="p-1 border-r border-b min-h-[70px] relative bg-gray-50/50">
                      {coursesInSlot.map((course, index) => {
                        const duration = getDurationInSlots(course.startTime, course.endTime);
                        const isStartingSlot = parseInt(time.replace(":", "")) === parseInt(course.startTime.replace(":", ""));
                        
                        // Only render the course card in its starting time slot
                        if (!isStartingSlot) return null;
                        
                        return (
                          <div
                            key={`${course.id}-${day}-${time}`}
                            className="absolute rounded-lg p-2 text-xs overflow-hidden shadow-md border border-white/20"
                            style={{
                              top: `${4 + index * 2}px`,
                              left: '4px',
                              right: '4px',
                              height: `${Math.max(duration * 70 - 12, 60)}px`,
                              backgroundColor: getTypeColor(course.type).includes('bg-') ? 
                                (course.type === 'core' ? '#3b82f6' :
                                 course.type === 'math' ? '#6366f1' :
                                 course.type === 'science' ? '#14b8a6' :
                                 course.type === 'ge' ? '#10b981' : '#6b7280') : '#3b82f6',
                              color: 'white',
                              zIndex: 10 + index
                            }}
                          >
                            <div className="font-bold text-sm mb-1">{course.code}</div>
                            <div className="text-xs opacity-95 mb-1 leading-tight line-clamp-1">{course.name}</div>
                            <div className="flex items-center gap-1 text-xs opacity-90 mb-1">
                              <User className="h-2.5 w-2.5 flex-shrink-0" />
                              <span className="truncate">{course.instructor}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs opacity-90 mb-1">
                              <MapPin className="h-2.5 w-2.5 flex-shrink-0" />
                              <span className="truncate">{course.location}</span>
                            </div>
                            <div className="flex gap-1 flex-wrap">
                              <Badge className="text-xs px-1.5 py-0.5 bg-white/20 text-white border-white/30">
                                {course.difficulty}
                              </Badge>
                              <Badge className="text-xs px-1.5 py-0.5 bg-white/20 text-white border-white/30">
                                {course.type}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleGrid;