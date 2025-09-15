import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  Target, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  User, 
  GraduationCap,
  CalendarDays,
  MessageCircle,
  Plus
} from 'lucide-react';
import MultiStepForm from "@/components/MultiStepForm";
import ScheduleGrid from "@/components/ScheduleGrid";
import ScheduleOptimizer from "@/components/ScheduleOptimizer";
import { AIAdvisor } from "@/components/AIAdvisor";
import { sampleCurrentSchedule, generateScheduleForUser } from "@/data/courseData";

interface FormData {
  major: string;
  year: string;
  graduationTimeline: string;
  focusArea: string;
  constraints: string[];
  completedCourses: string[];
  apScores: { course: string; score: number }[];
}

const Dashboard = () => {
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [userProfile, setUserProfile] = useState<FormData | null>(null);
  const [currentSchedule, setCurrentSchedule] = useState<any[]>([]);
  
  // Generate schedule when user profile changes
  const updateScheduleBasedOnProfile = () => {
    if (userProfile) {
      const personalizedSchedule = generateScheduleForUser({
        completedCourses: userProfile.completedCourses,
        apScores: userProfile.apScores,
        graduationTimeline: userProfile.graduationTimeline
      });
      setCurrentSchedule(personalizedSchedule);
    }
  };
  const [scheduleDays, setScheduleDays] = useState(5);
  const [activeTab, setActiveTab] = useState('schedule');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  // Calculate dynamic stats based on user profile
  const getStatsForYear = (year: string) => {
    switch (year?.toLowerCase()) {
      case 'freshman':
        return {
          completedCourses: 0,
          currentGPA: 'N/A',
          creditsRemaining: 180,
          timeToGraduate: '4yr'
        };
      case 'sophomore':
        return {
          completedCourses: 12,
          currentGPA: '3.4',
          creditsRemaining: 132,
          timeToGraduate: '3yr'
        };
      case 'junior':
        return {
          completedCourses: 24,
          currentGPA: '3.6',
          creditsRemaining: 84,
          timeToGraduate: '2yr'
        };
      case 'senior':
        return {
          completedCourses: 36,
          currentGPA: '3.7',
          creditsRemaining: 36,
          timeToGraduate: '1yr'
        };
      default:
        return {
          completedCourses: 0,
          currentGPA: 'N/A',
          creditsRemaining: 180,
          timeToGraduate: '4yr'
        };
    }
  };

  const stats = getStatsForYear(userProfile?.year || 'freshman');

  useEffect(() => {
    updateScheduleBasedOnProfile();
  }, [userProfile]);

  // Initialize with default schedule on mount
  useEffect(() => {
    if (!isSetupComplete) {
      const defaultSchedule = generateScheduleForUser({});
      setCurrentSchedule(defaultSchedule);
    }
  }, []);

  const handleFormSubmit = (data: FormData) => {
    setUserProfile(data);
    setIsSetupComplete(true);
  };

  if (!isSetupComplete) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
        <MultiStepForm onComplete={handleFormSubmit} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground shadow-elevated">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Academic Planner</h1>
              <p className="text-primary-foreground/80">Your personalized academic journey</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold">{userProfile?.major}</p>
                <p className="text-sm text-primary-foreground/80">{userProfile?.year} • {userProfile?.graduationTimeline}</p>
              </div>
              <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed Courses</p>
                  <p className="text-3xl font-bold text-primary">{stats.completedCourses}</p>
                </div>
                <CheckCircle className="h-10 w-10 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current GPA</p>
                  <p className="text-3xl font-bold text-primary">{stats.currentGPA}</p>
                </div>
                <TrendingUp className="h-10 w-10 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Credits Remaining</p>
                  <p className="text-3xl font-bold text-primary">{stats.creditsRemaining}</p>
                </div>
                <Target className="h-10 w-10 text-warning" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Time to Graduate</p>
                  <p className="text-3xl font-bold text-primary">{stats.timeToGraduate}</p>
                </div>
                <Clock className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Left Column - Schedule and Planning */}
          <div className="xl:col-span-3 space-y-8">
            <Tabs defaultValue="schedule" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="schedule" className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  Current Schedule
                </TabsTrigger>
                <TabsTrigger value="roadmap" className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Academic Roadmap
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Recommendations
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="schedule" className="space-y-6">
                <ScheduleOptimizer 
                  currentSchedule={currentSchedule}
                  onScheduleUpdate={setCurrentSchedule}
                  scheduleDays={scheduleDays}
                  onScheduleDaysChange={setScheduleDays}
                />
                <ScheduleGrid 
                  courses={currentSchedule} 
                  scheduleDays={scheduleDays}
                />
              </TabsContent>
              
              <TabsContent value="roadmap" className="space-y-6">
                {/* Degree Requirements Section */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Degree Requirements Progress
                    </CardTitle>
                    <CardDescription>Track your progress towards graduation requirements</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Total Credits */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Total Credits</span>
                          <span className="text-sm text-muted-foreground">
                            {userProfile ? 
                              ((userProfile.completedCourses?.length || 0) + (userProfile.apScores?.length || 0)) * 4 : 0
                            } / 180
                          </span>
                        </div>
                        <Progress 
                          value={userProfile ? 
                            (((userProfile.completedCourses?.length || 0) + (userProfile.apScores?.length || 0)) * 4 / 180) * 100 : 0
                          } 
                          className="h-2" 
                        />
                        <span className="text-xs text-muted-foreground">
                          {180 - (userProfile ? ((userProfile.completedCourses?.length || 0) + (userProfile.apScores?.length || 0)) * 4 : 0)} credits remaining
                        </span>
                      </div>

                      {/* Major Requirements */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Major Courses</span>
                          <span className="text-sm text-muted-foreground">
                            {(() => {
                              if (!userProfile) return "0 / 15";
                              const completedMajor = userProfile.completedCourses?.filter(course => 
                                course.startsWith('CS') || course.startsWith('MATH')
                              ).length || 0;
                              const apMajor = userProfile.apScores?.filter(ap => {
                                const courseName = ap.course.toLowerCase();
                                return courseName.includes('computer science') || courseName.includes('calculus');
                              }).length || 0;
                              return `${completedMajor + apMajor} / 15`;
                            })()}
                          </span>
                        </div>
                        <Progress 
                          value={(() => {
                            if (!userProfile) return 0;
                            const completedMajor = userProfile.completedCourses?.filter(course => 
                              course.startsWith('CS') || course.startsWith('MATH')
                            ).length || 0;
                            const apMajor = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('computer science') || courseName.includes('calculus');
                            }).length || 0;
                            return ((completedMajor + apMajor) / 15) * 100;
                          })()}
                          className="h-2" 
                        />
                        <span className="text-xs text-muted-foreground">
                          {(() => {
                            if (!userProfile) return "15 courses remaining";
                            const completedMajor = userProfile.completedCourses?.filter(course => 
                              course.startsWith('CS') || course.startsWith('MATH')
                            ).length || 0;
                            const apMajor = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('computer science') || courseName.includes('calculus');
                            }).length || 0;
                            return `${15 - (completedMajor + apMajor)} courses remaining`;
                          })()}
                        </span>
                      </div>

                      {/* General Education */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">General Education</span>
                          <span className="text-sm text-muted-foreground">
                            {(() => {
                              if (!userProfile) return "0 / 10";
                              const completedGE = userProfile.completedCourses?.filter(course => 
                                course.startsWith('ENGCOMP') || course.startsWith('HIST') || 
                                course.startsWith('PSYCH') || course.includes('GE')
                              ).length || 0;
                              const apGE = userProfile.apScores?.filter(ap => {
                                const courseName = ap.course.toLowerCase();
                                return courseName.includes('english') || courseName.includes('history') || 
                                       courseName.includes('psychology') || courseName.includes('us history') ||
                                       courseName.includes('world history');
                              }).length || 0;
                              return `${completedGE + apGE} / 10`;
                            })()}
                          </span>
                        </div>
                        <Progress 
                          value={(() => {
                            if (!userProfile) return 0;
                            const completedGE = userProfile.completedCourses?.filter(course => 
                              course.startsWith('ENGCOMP') || course.startsWith('HIST') || 
                              course.startsWith('PSYCH') || course.includes('GE')
                            ).length || 0;
                            const apGE = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('english') || courseName.includes('history') || 
                                     courseName.includes('psychology') || courseName.includes('us history') ||
                                     courseName.includes('world history');
                            }).length || 0;
                            return ((completedGE + apGE) / 10) * 100;
                          })()}
                          className="h-2" 
                        />
                        <span className="text-xs text-muted-foreground">
                          {(() => {
                            if (!userProfile) return "10 courses remaining";
                            const completedGE = userProfile.completedCourses?.filter(course => 
                              course.startsWith('ENGCOMP') || course.startsWith('HIST') || 
                              course.startsWith('PSYCH') || course.includes('GE')
                            ).length || 0;
                            const apGE = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('english') || courseName.includes('history') || 
                                     courseName.includes('psychology') || courseName.includes('us history') ||
                                     courseName.includes('world history');
                            }).length || 0;
                            return `${10 - (completedGE + apGE)} courses remaining`;
                          })()}
                        </span>
                      </div>

                      {/* Science Requirements */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Science Courses</span>
                          <span className="text-sm text-muted-foreground">
                            {(() => {
                              if (!userProfile) return "0 / 6";
                              const completedScience = userProfile.completedCourses?.filter(course => 
                                course.startsWith('PHYSICS') || course.startsWith('CHEM') || 
                                course.startsWith('LIFESCI') || course.startsWith('STATS')
                              ).length || 0;
                              const apScience = userProfile.apScores?.filter(ap => {
                                const courseName = ap.course.toLowerCase();
                                return courseName.includes('physics') || courseName.includes('chemistry') || 
                                       courseName.includes('biology') || courseName.includes('statistics');
                              }).length || 0;
                              return `${completedScience + apScience} / 6`;
                            })()}
                          </span>
                        </div>
                        <Progress 
                          value={(() => {
                            if (!userProfile) return 0;
                            const completedScience = userProfile.completedCourses?.filter(course => 
                              course.startsWith('PHYSICS') || course.startsWith('CHEM') || 
                              course.startsWith('LIFESCI') || course.startsWith('STATS')
                            ).length || 0;
                            const apScience = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('physics') || courseName.includes('chemistry') || 
                                     courseName.includes('biology') || courseName.includes('statistics');
                            }).length || 0;
                            return ((completedScience + apScience) / 6) * 100;
                          })()}
                          className="h-2" 
                        />
                        <span className="text-xs text-muted-foreground">
                          {(() => {
                            if (!userProfile) return "6 courses remaining";
                            const completedScience = userProfile.completedCourses?.filter(course => 
                              course.startsWith('PHYSICS') || course.startsWith('CHEM') || 
                              course.startsWith('LIFESCI') || course.startsWith('STATS')
                            ).length || 0;
                            const apScience = userProfile.apScores?.filter(ap => {
                              const courseName = ap.course.toLowerCase();
                              return courseName.includes('physics') || courseName.includes('chemistry') || 
                                     courseName.includes('biology') || courseName.includes('statistics');
                            }).length || 0;
                            return `${6 - (completedScience + apScience)} courses remaining`;
                          })()}
                        </span>
                      </div>
                    </div>

                    {/* AP Credits Summary */}
                    {userProfile?.apScores && userProfile.apScores.length > 0 && (
                      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <GraduationCap className="h-4 w-4" />
                          AP Credits Applied
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Total AP Credits: </span>
                            <span className="text-success font-semibold">
                              {userProfile.apScores.length * 4} credits
                            </span>
                          </div>
                          <div>
                            <span className="font-medium">Courses Skipped: </span>
                            <span className="text-success font-semibold">
                              {userProfile.apScores.length} courses
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          AP credits have been applied to reduce your degree requirements
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>4-Year Academic Roadmap</CardTitle>
                    <CardDescription>Your personalized path to graduation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Year Progress */}
                      {["Freshman", "Sophomore", "Junior", "Senior"].map((year, index) => {
                        const currentYearIndex = userProfile?.year === 'freshman' ? 0 : 
                                               userProfile?.year === 'sophomore' ? 1 : 
                                               userProfile?.year === 'junior' ? 2 : 3;
                        
                        const isCompleted = index < currentYearIndex;
                        const isInProgress = index === currentYearIndex;
                        const isFuture = index > currentYearIndex;
                        
                        return (
                          <div key={year} className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                              isCompleted ? "bg-success text-success-foreground" : 
                              isInProgress ? "bg-warning text-warning-foreground" :
                              "bg-muted text-muted-foreground"
                            }`}>
                              {index + 1}
                            </div>
                            <h4 className="text-lg font-semibold">{year} Year</h4>
                            {isCompleted && <Badge variant="secondary">Completed</Badge>}
                            {isInProgress && <Badge className="bg-warning text-warning-foreground">In Progress</Badge>}
                            {isFuture && <Badge variant="outline">Planned</Badge>}
                          </div>
                          
                          <div className="ml-11 grid grid-cols-3 gap-4">
                            <Card className="shadow-course">
                              <CardContent className="p-4">
                                <h5 className="font-medium mb-2">Fall Quarter</h5>
                                <div className="space-y-1 text-sm">
                                  {index === 0 ? (
                                    // Freshman Fall
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS31 - Intro to CS I</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>MATH31A - Calculus</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>ENGCOMP3 - Writing</span>
                                      </div>
                                    </>
                                  ) : index === 1 ? (
                                    // Sophomore Fall
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS111 - Operating Systems</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>STATS100A - Probability</span>
                                      </div>
                                    </>
                                  ) : index === 2 ? (
                                    // Junior Fall
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS143 - Database Systems</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>Upper Division Elective</span>
                                      </div>
                                    </>
                                  ) : (
                                    // Senior Fall
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS174A - Computer Graphics</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>General Education</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="shadow-course">
                              <CardContent className="p-4">
                                <h5 className="font-medium mb-2">Winter Quarter</h5>
                                <div className="space-y-1 text-sm">
                                  {index === 0 ? (
                                    // Freshman Winter
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS32 - Data Structures</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>MATH31B - Integration & Series</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>MATH61 - Discrete Structures</span>
                                      </div>
                                    </>
                                  ) : index === 1 ? (
                                    // Sophomore Winter
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS35L - Software Construction</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>MATH33A - Linear Algebra</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>PHYSICS1B - E&M</span>
                                      </div>
                                    </>
                                  ) : index === 2 ? (
                                    // Junior Winter
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS131 - Programming Languages</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS180 - Algorithms & Complexity</span>
                                      </div>
                                    </>
                                  ) : (
                                    // Senior Winter
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS170A - Machine Learning</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS188 - Computer Vision</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="shadow-course">
                              <CardContent className="p-4">
                                <h5 className="font-medium mb-2">Spring Quarter</h5>
                                <div className="space-y-1 text-sm">
                                  {index === 0 ? (
                                    // Freshman Spring
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS33 - Computer Organization</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>MATH32A - Multivariable Calculus</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>PHYSICS1A - Mechanics</span>
                                      </div>
                                    </>
                                  ) : index === 1 ? (
                                    // Sophomore Spring
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS118 - Computer Networking</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>Technical Elective</span>
                                      </div>
                                    </>
                                  ) : index === 2 ? (
                                    // Junior Spring
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS181 - Formal Languages</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>General Education</span>
                                      </div>
                                    </>
                                  ) : (
                                    // Senior Spring
                                    <>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>CS161 - Artificial Intelligence</span>
                                      </div>
                                      <div className={`flex items-center gap-2 ${isCompleted ? 'text-success' : isInProgress ? 'text-warning' : 'text-muted-foreground'}`}>
                                        {isCompleted ? <CheckCircle className="h-3 w-3 text-success" /> : 
                                         isInProgress ? <AlertCircle className="h-3 w-3 text-warning" /> : 
                                         <div className="h-3 w-3 rounded-full border border-muted-foreground" />}
                                        <span>Capstone Project</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-6">
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Recommended for Next Quarter</CardTitle>
                    <CardDescription>Based on your academic progress and goals</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        code: "CS111",
                        name: "Operating Systems Principles",
                        reason: "Critical prerequisite for advanced CS courses",
                        priority: "high"
                      },
                      {
                        code: "STATS100A",
                        name: "Introduction to Probability",
                        reason: "Foundation for machine learning track",
                        priority: "medium"
                      },
                      {
                        code: "ENGCOMP3",
                        name: "English Composition 3",
                        reason: "Fulfill writing requirement",
                        priority: "low"
                      }
                    ].map((course, index) => (
                      <Card key={index} className="shadow-course">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold">{course.code}</h4>
                              <p className="text-sm text-muted-foreground">{course.name}</p>
                              <p className="text-xs text-muted-foreground mt-1">{course.reason}</p>
                            </div>
                            <Badge className={
                              course.priority === "high" ? "bg-destructive text-destructive-foreground" :
                              course.priority === "medium" ? "bg-warning text-warning-foreground" :
                              "bg-muted text-muted-foreground"
                            }>
                              {course.priority} priority
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                {/* Study Plans Section */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Study Plans</span>
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Plan
                      </Button>
                    </CardTitle>
                    <CardDescription>Personalized academic planning paths</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        id: '1',
                        title: 'AI Specialization Track',
                        description: 'Optimized path for artificial intelligence and machine learning focus',
                        timeline: '4 semesters',
                        courses: ['CS188', 'CS189', 'CS285', 'CS294'],
                        milestones: ['Complete core AI courses', 'Research project', 'Industry internship'],
                        created: new Date('2024-01-15')
                      },
                      {
                        id: '2',
                        title: 'Early Graduation Plan',
                        description: 'Accelerated timeline to graduate in 3.5 years',
                        timeline: '7 semesters',
                        courses: ['CS61A', 'CS61B', 'CS70', 'CS188', 'CS189'],
                        milestones: ['Summer courses', 'Overload quarters', 'Thesis completion'],
                        created: new Date('2024-02-01')
                      }
                    ].map((plan) => (
                      <Card key={plan.id}>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{plan.title}</CardTitle>
                              <CardDescription>{plan.description}</CardDescription>
                            </div>
                            <Badge variant="outline">{plan.timeline}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Courses</h4>
                            <div className="flex flex-wrap gap-2">
                              {plan.courses.map((course) => (
                                <Badge key={course} variant="secondary">{course}</Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-sm mb-2">Milestones</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {plan.milestones.map((milestone, index) => (
                                <li key={index} className="flex items-center space-x-2">
                                  <CheckCircle className="h-3 w-3 text-green-500" />
                                  <span>{milestone}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t">
                            <span className="text-xs text-gray-500">
                              Created {plan.created.toLocaleDateString()}
                            </span>
                            <div className="space-x-2">
                              <Button variant="outline" size="sm">View Details</Button>
                              <Button size="sm">Apply Plan</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - AI Advisor */}
          <div className="space-y-8">
            <AIAdvisor 
              studentId="user123"
              currentSchedule={currentSchedule}
              userProfile={userProfile}
              onTabChange={handleTabChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;