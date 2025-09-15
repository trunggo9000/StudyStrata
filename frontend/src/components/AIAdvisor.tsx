import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  recommendations?: CourseRecommendation[];
}

interface CourseRecommendation {
  courseId: string;
  title: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
  quarter: string;
}

interface AcademicInsight {
  type: 'progress' | 'warning' | 'opportunity' | 'achievement';
  title: string;
  description: string;
  actionable?: boolean;
  action?: string;
}

interface StudyPlan {
  id: string;
  title: string;
  description: string;
  timeline: string;
  courses: string[];
  milestones: string[];
  created: Date;
}

interface AIAdvisorProps {
  studentId?: string;
  currentSchedule?: any[];
  onCourseRecommendation?: (courseId: string) => void;
  onScheduleUpdate?: (plan: StudyPlan) => void;
  userProfile?: {
    completedCourses?: string[];
    apScores?: { course: string; score: number }[];
    graduationTimeline?: string;
    major?: string;
  };
  onTabChange?: (tab: string) => void;
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({
  studentId,
  currentSchedule = [],
  onCourseRecommendation,
  onScheduleUpdate,
  userProfile,
  onTabChange
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [insights, setInsights] = useState<AcademicInsight[]>([]);
  const [studyPlans, setStudyPlans] = useState<StudyPlan[]>([]);
  const [activeTab, setActiveTab] = useState('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock data
  const mockInsights: AcademicInsight[] = [
    {
      type: 'progress',
      title: 'On Track for Graduation',
      description: 'You\'re progressing well towards your Computer Science degree. 65% complete with major requirements.',
      actionable: false
    },
    {
      type: 'warning',
      title: 'Prerequisites Gap',
      description: 'You need to complete CS70 before taking advanced AI courses next year.',
      actionable: true,
      action: 'Schedule CS70 for Fall 2024'
    },
    {
      type: 'opportunity',
      title: 'Research Opportunity',
      description: 'Based on your interest in AI, consider joining Prof. Smith\'s machine learning research group.',
      actionable: true,
      action: 'Apply for research position'
    },
    {
      type: 'achievement',
      title: 'Strong Foundation',
      description: 'Excellent performance in core CS courses. Average GPA: 3.8 in major courses.',
      actionable: false
    }
  ];

  const mockStudyPlans: StudyPlan[] = [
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
  ];

  useEffect(() => {
    setInsights(mockInsights);
    setStudyPlans(mockStudyPlans);
    
    // Welcome message
    const welcomeMessage: Message = {
      id: '1',
      type: 'assistant',
      content: 'Hi! I\'m your AI Academic Advisor. I can help you with course planning, degree requirements, and academic guidance. What would you like to discuss today?',
      timestamp: new Date(),
      suggestions: [
        'Plan my next semester',
        'Check degree progress',
        'Recommend electives',
        'Find research opportunities'
      ]
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): Message => {
    const input = userInput.toLowerCase();
    let content = '';
    let recommendations: CourseRecommendation[] = [];
    let suggestions: string[] = [];

    if (input.includes('degree requirements') || input.includes('requirements')) {
      const completedCourses = userProfile?.completedCourses || [];
      const major = userProfile?.major || 'Computer Science';
      
      content = `Here are the ${major} degree requirements:\n\n**Core Requirements (72 units):**\n• CS31, CS32, CS33 - Programming Fundamentals\n• CS35L - Software Construction\n• CS111 - Operating Systems\n• CS118 - Computer Network Fundamentals\n• CS180, CS181 - Algorithms and Complexity\n\n**Mathematics (20 units):**\n• MATH31A, 31B, 32A, 32B - Calculus Series\n• MATH61 - Discrete Structures\n\n**Science (12 units):**\n• PHYSICS1A, 1B, 1C - Physics Series\n• Or CHEM20A, 20B - Chemistry Series\n\n**Technical Breadth (20 units):**\n• Choose from approved upper-division courses\n\n**General Education (60 units):**\n• Writing I & II, Diversity, Arts & Literature, etc.\n\n**Capstone (4 units):**\n• CS188, CS180, or approved project course\n\nBased on your completed courses (${completedCourses.length}), you still need approximately ${Math.max(0, 45 - completedCourses.length)} courses to complete your degree.`;
      
      suggestions = ['Show missing courses only', 'Plan course sequence', 'Check prerequisites'];
    } else if (input.includes('alternative schedule') || input.includes('generate') && input.includes('schedule')) {
      const completedCourses = userProfile?.completedCourses || [];
      const apScores = userProfile?.apScores || [];
      const graduationTimeline = userProfile?.graduationTimeline || '4_years';
      
      // Get AP equivalent courses
      const apEquivalents: string[] = [];
      apScores.forEach(ap => {
        if (ap.course === "Computer Science A" && ap.score >= 4) apEquivalents.push("CS31");
        if (ap.course === "Calculus BC" && ap.score >= 4) apEquivalents.push("MATH31A", "MATH31B");
        if (ap.course === "Calculus AB" && ap.score >= 4) apEquivalents.push("MATH31A");
        if (ap.course === "Physics C: Mechanics" && ap.score >= 4) apEquivalents.push("PHYSICS1A");
      });

      const excludedCourses = [...completedCourses, ...apEquivalents];
      const courseCount = graduationTimeline === "3_years" ? 5 : graduationTimeline === "5_years" ? 3 : 4;
      
      content = `Here's an alternative schedule for ${graduationTimeline.replace('_', ' ')} graduation:\n\n**Recommended Next Quarter (${courseCount} courses):**\n\n`;
      
      // Generate course recommendations based on what's not completed
      const nextCourses = [];
      if (!excludedCourses.includes('CS32')) nextCourses.push('CS32 - Data Structures');
      if (!excludedCourses.includes('CS33')) nextCourses.push('CS33 - Computer Organization');
      if (!excludedCourses.includes('CS35L')) nextCourses.push('CS35L - Software Construction');
      if (!excludedCourses.includes('MATH31B')) nextCourses.push('MATH31B - Integration and Infinite Series');
      if (!excludedCourses.includes('MATH32A')) nextCourses.push('MATH32A - Calculus of Several Variables');
      if (!excludedCourses.includes('PHYSICS1A')) nextCourses.push('PHYSICS1A - Mechanics');
      if (!excludedCourses.includes('ENGCOMP3')) nextCourses.push('ENGCOMP3 - Writing III');
      
      nextCourses.slice(0, courseCount).forEach((course, index) => {
        content += `${index + 1}. ${course}\n`;
      });
      
      content += `\n**Schedule Benefits:**\n• Maintains prerequisite sequence\n• Balances technical and GE requirements\n• Optimized for ${graduationTimeline.replace('_', ' ')} timeline\n• Considers your AP credits and completed courses`;
      
      recommendations = nextCourses.slice(0, Math.min(3, courseCount)).map((course, index) => ({
        courseId: course.split(' - ')[0],
        title: course.split(' - ')[1] || course,
        reason: index === 0 ? 'Next logical step in CS sequence' : 'Important for degree progression',
        priority: index < 2 ? 'high' : 'medium',
        quarter: 'Next Quarter'
      }));
      
      suggestions = ['Apply this schedule', 'See alternative options', 'Check time conflicts'];
    } else if (input.includes('plan') || input.includes('semester')) {
      content = 'Based on your current progress and interests, I recommend focusing on core CS courses next semester. You should prioritize CS61B (Data Structures) and consider adding CS70 (Discrete Math) to stay on track for advanced courses.';
      recommendations = [
        {
          courseId: 'CS61B',
          title: 'Data Structures',
          reason: 'Essential prerequisite for advanced CS courses',
          priority: 'high',
          quarter: 'Fall 2024'
        },
        {
          courseId: 'CS70',
          title: 'Discrete Mathematics and Probability Theory',
          reason: 'Required for theoretical CS courses',
          priority: 'high',
          quarter: 'Fall 2024'
        }
      ];
      suggestions = ['Show detailed course sequence', 'Check for conflicts', 'Alternative options'];
    } else if (input.includes('progress') || input.includes('graduation')) {
      const completedCourses = userProfile?.completedCourses || [];
      const apScores = userProfile?.apScores || [];
      const totalCredits = (completedCourses.length * 4) + (apScores.filter(ap => ap.score >= 4).length * 4);
      const progressPercent = Math.min((totalCredits / 180) * 100, 100);
      
      content = `You've completed ${Math.round(progressPercent)}% of your degree requirements with ${totalCredits} units earned. You're on track to graduate in ${userProfile?.graduationTimeline || '4 years'}. You need approximately ${Math.max(0, 180 - totalCredits)} more units to complete your degree.`;
      suggestions = ['View detailed progress report', 'Plan remaining courses', 'Graduation timeline'];
    } else if (input.includes('elective') || input.includes('recommend')) {
      content = 'Based on your strong performance in programming courses and interest in AI, I recommend CS188 (Intro to AI) or CS186 (Database Systems). Both align well with current industry trends and your academic strengths.';
      recommendations = [
        {
          courseId: 'CS188',
          title: 'Introduction to Artificial Intelligence',
          reason: 'Matches your AI interests and has high industry relevance',
          priority: 'high',
          quarter: 'Spring 2025'
        },
        {
          courseId: 'CS186',
          title: 'Introduction to Database Systems',
          reason: 'Valuable for software engineering roles',
          priority: 'medium',
          quarter: 'Spring 2025'
        }
      ];
      suggestions = ['Compare course details', 'Check prerequisites', 'See career outcomes'];
    } else if (input.includes('research') || input.includes('opportunity')) {
      content = 'There are several research opportunities that match your profile. Prof. Johnson\'s NLP lab is accepting undergraduates, and the robotics lab has openings for students with strong programming backgrounds. I can help you prepare applications.';
      suggestions = ['View research positions', 'Application tips', 'Faculty contacts'];
    } else {
      content = 'I can help you with course planning, degree progress tracking, research opportunities, and academic guidance. What specific area would you like to explore?';
      suggestions = [
        'Plan next semester courses',
        'Check graduation requirements',
        'Find research opportunities',
        'Career guidance'
      ];
    }

    return {
      id: Date.now().toString(),
      type: 'assistant',
      content,
      timestamp: new Date(),
      recommendations: recommendations.length > 0 ? recommendations : undefined,
      suggestions
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'progress': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case 'opportunity': return <Lightbulb className="h-4 w-4 text-blue-600" />;
      case 'achievement': return <CheckCircle className="h-4 w-4 text-purple-600" />;
      default: return <MessageSquare className="h-4 w-4 text-gray-600" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'progress': return 'border-green-200 bg-green-50';
      case 'warning': return 'border-orange-200 bg-orange-50';
      case 'opportunity': return 'border-blue-200 bg-blue-50';
      case 'achievement': return 'border-purple-200 bg-purple-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b">
          <TabsList className="grid w-full grid-cols-1">
            <TabsTrigger value="chat" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>AI Advisor</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="chat" className="flex flex-col h-full mt-0">
          <div className="flex-1 overflow-y-auto p-4 max-h-[400px]">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`flex items-start space-x-2 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.type === 'user' ? 'bg-blue-600' : 'bg-gradient-to-r from-purple-600 to-blue-600'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="h-4 w-4 text-white" />
                        ) : (
                          <Bot className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <div className={`rounded-lg p-3 ${
                        message.type === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <p className="text-xs mt-1 opacity-70">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    {/* Course Recommendations */}
                    {message.recommendations && message.recommendations.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <h4 className="text-sm font-medium text-gray-700">Recommended Courses:</h4>
                        <div className="grid gap-2">
                          {message.recommendations.map((rec, index) => (
                            <Card key={index} className="p-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium text-sm">{rec.courseId}</span>
                                    <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}>
                                      {rec.priority}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600 mt-1">{rec.title}</p>
                                  <p className="text-xs text-gray-500 mt-1">{rec.reason}</p>
                                  <p className="text-xs text-gray-400 mt-1">Suggested: {rec.quarter}</p>
                                </div>
                                <Button 
                                  size="sm" 
                                  onClick={() => onCourseRecommendation?.(rec.courseId)}
                                  className="ml-2"
                                >
                                  Add
                                </Button>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggestions */}
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs"
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="border-t p-4 bg-white">
            <div className="flex space-x-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask me about courses, degree requirements, or academic planning..."
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1"
              />
              <Button onClick={sendMessage} disabled={!inputMessage.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Actions below chat */}
          <div className="border-t p-4 bg-gray-50">
            <h4 className="font-medium text-sm mb-3 text-gray-700">Quick Actions</h4>
            <div className="space-y-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => {
                  const message = "Can you generate an alternative schedule for me based on my current progress and graduation timeline?";
                  setInputMessage(message);
                  sendMessage();
                }}
              >
                <Target className="h-3 w-3 mr-2" />
                Generate Alternative Schedule
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => {
                  const message = "Can you show me the Computer Science degree requirements and what courses I still need to complete?";
                  setInputMessage(message);
                  sendMessage();
                }}
              >
                <BookOpen className="h-3 w-3 mr-2" />
                View Degree Requirements
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={() => {
                  const message = "I'd like to update my academic goals and focus areas.";
                  setInputMessage(message);
                  sendMessage();
                }}
              >
                <MessageSquare className="h-3 w-3 mr-2" />
                Update Academic Goals
              </Button>
            </div>
          </div>

          {/* Academic Insights below Quick Actions */}
          <div className="border-t p-4 bg-white">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-medium text-sm text-gray-700">Academic Insights</h4>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-3 w-3 mr-1" />
                Refresh
              </Button>
            </div>

            <div className="space-y-3">
              {insights.map((insight, index) => (
                <Card key={index} className={getInsightColor(insight.type)}>
                  <CardContent className="p-3">
                    <div className="flex items-start space-x-2">
                      {getInsightIcon(insight.type)}
                      <div className="flex-1">
                        <h5 className="font-medium text-xs">{insight.title}</h5>
                        <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
                        {insight.actionable && insight.action && (
                          <Button variant="outline" size="sm" className="mt-2">
                            {insight.action}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Progress Overview */}
            <div className="mt-4">
              <h5 className="font-medium text-xs text-gray-700 mb-2 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                Degree Progress
              </h5>
              <div className="space-y-2">
                {(() => {
                  const completedCourses = userProfile?.completedCourses || [];
                  const apScores = userProfile?.apScores || [];
                  
                  // Calculate credits from completed courses (assume 4 credits each)
                  const completedCredits = completedCourses.length * 4;
                  
                  // Calculate AP credits
                  const apCredits = apScores.reduce((total, ap) => {
                    if (ap.score >= 4) {
                      switch (ap.course) {
                        case "Computer Science A": return total + 4;
                        case "Calculus BC": return total + 8;
                        case "Calculus AB": return total + 4;
                        case "Physics C: Mechanics": return total + 4;
                        case "English Language": return total + 4;
                        default: return total + 4;
                      }
                    }
                    return total;
                  }, 0);
                  
                  const totalCredits = completedCredits + apCredits;
                  const totalRequired = 180;
                  const majorRequired = 72;
                  const geRequired = 60;
                  
                  // Calculate major progress (assume 60% of completed courses are major courses)
                  const majorCredits = Math.floor(completedCredits * 0.6) + Math.floor(apCredits * 0.3);
                  const majorProgress = Math.min((majorCredits / majorRequired) * 100, 100);
                  
                  // Calculate GE progress (assume 30% of completed courses are GE)
                  const geCredits = Math.floor(completedCredits * 0.3) + Math.floor(apCredits * 0.5);
                  const geProgress = Math.min((geCredits / geRequired) * 100, 100);
                  
                  const overallProgress = Math.min((totalCredits / totalRequired) * 100, 100);
                  
                  return (
                    <>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Major Requirements</span>
                          <span>{Math.round(majorProgress)}%</span>
                        </div>
                        <Progress value={majorProgress} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>General Education</span>
                          <span>{Math.round(geProgress)}%</span>
                        </div>
                        <Progress value={geProgress} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Total Units</span>
                          <span>{totalCredits}/{totalRequired}</span>
                        </div>
                        <Progress value={overallProgress} className="h-2" />
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="mt-0">
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-semibold">Academic Insights</h3>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            <div className="grid gap-3">
              {insights.map((insight, index) => (
                <Card key={index} className={getInsightColor(insight.type)}>
                  <CardContent className="p-3">
                    <div className="flex items-start space-x-3">
                      {getInsightIcon(insight.type)}
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{insight.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                        {insight.actionable && insight.action && (
                          <Button variant="outline" size="sm" className="mt-2">
                            {insight.action}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Progress Overview */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <TrendingUp className="h-4 w-4" />
                  <span>Degree Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Major Requirements</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>General Education</span>
                    <span>80%</span>
                  </div>
                  <Progress value={80} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Total Units</span>
                    <span>120/180</span>
                  </div>
                  <Progress value={67} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="plans" className="mt-0">
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-semibold">Study Plans</h3>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Create Plan
              </Button>
            </div>

            <div className="grid gap-4">
              {studyPlans.map((plan) => (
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

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        Created {plan.created.toLocaleDateString()}
                      </span>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        <Button size="sm" onClick={() => onScheduleUpdate?.(plan)}>
                          Apply Plan
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
