export type TeamMember = {
  id: number;
  name: string;
  role: string;
  initials: string;
  color: string;
  availability: "Available" | "Busy" | "Away";
};

export type PlannerTask = {
  id: number;
  title: string;
  description: string;
  assigneeId: number;
  day: string;
  startTime: string;
  duration: number;
  status: "Todo" | "In Progress" | "Completed";
  priority: "Low" | "Medium" | "High";
};

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Product Designer",
    initials: "AM",
    color: "bg-violet-100 text-violet-700",
    availability: "Available",
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Frontend Developer",
    initials: "SC",
    color: "bg-blue-100 text-blue-700",
    availability: "Busy",
  },
  {
    id: 3,
    name: "David Wilson",
    role: "Backend Developer",
    initials: "DW",
    color: "bg-emerald-100 text-emerald-700",
    availability: "Available",
  },
  {
    id: 4,
    name: "Emma Taylor",
    role: "Project Manager",
    initials: "ET",
    color: "bg-amber-100 text-amber-700",
    availability: "Away",
  },
];

export const plannerTasks: PlannerTask[] = [
  {
    id: 1,
    title: "Dashboard wireframes",
    description: "Finalize dashboard layout and components.",
    assigneeId: 1,
    day: "Monday",
    startTime: "09:00",
    duration: 2,
    status: "Completed",
    priority: "High",
  },
  {
    id: 2,
    title: "Implement navigation",
    description: "Build responsive application navigation.",
    assigneeId: 2,
    day: "Monday",
    startTime: "11:00",
    duration: 1145,
    status: "In Progress",
    priority: "High",
  },
  {
    id: 3,
    title: "API integration",
    description: "Connect project endpoints.",
    assigneeId: 3,
    day: "Tuesday",
    startTime: "10:00",
    duration: 3,
    status: "Todo",
    priority: "Medium",
  },
  {
    id: 4,
    title: "Team planning",
    description: "Review sprint goals and priorities.",
    assigneeId: 4,
    day: "Wednesday",
    startTime: "09:00",
    duration: 1,
    status: "Todo",
    priority: "Medium",
  },
  {
    id: 5,
    title: "Component testing",
    description: "Test shared planner components.",
    assigneeId: 2,
    day: "Thursday",
    startTime: "13:00",
    duration: 2,
    status: "In Progress",
    priority: "High",
  },
  {
    id: 6,
    title: "Release preparation",
    description: "Review release checklist.",
    assigneeId: 3,
    day: "Friday",
    startTime: "14:00",
    duration: 2,
    status: "Todo",
    priority: "Low",
  },
];

export const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];