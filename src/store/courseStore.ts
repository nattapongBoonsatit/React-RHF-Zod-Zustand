import { create } from 'zustand';

interface Course {
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  instructor: string;
  grade: string;
}

interface CourseState {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (courseCode: string) => void;
  calculateGPA: () => number;
}

const initialCourses: Course[] = [
  {
    code: "10301211",
    nameTH: "คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์",
    nameEN: "Mathematics for Computer Science",
    credit: 3,
    instructor: "อาจารย์ ดร.พยุงศักดิ์ เกษมสำราญ",
    grade: ""
  },
  {
    code: "10301222",
    nameTH: "โครงสร้างข้อมูลและอัลกอริทึม",
    nameEN: "Data Structure and Algorithm",
    credit: 3,
    instructor: "ดร.ปวีณ เขื่อนแก้ว",
    grade: ""
  },
  {
    code: "10301223",
    nameTH: "ฐานข้อมูลโครงสร้างเชิงสัมพันธ์",
    nameEN: "Structure Relational Database",
    credit: 3,
    instructor: "อาจารย์อรรถวิท ชังคมานนท์",
    grade: ""
  },
  {
    code: "10301225",
    nameTH: "วิศวกรรมซอฟต์แวร์",
    nameEN: "Software Engineering",
    credit: 3,
    instructor: "ดร.สมนึก สินธุปวน",
    grade: ""
  },
  {
    code: "10301231",
    nameTH: "เว็บเทคโนโลยี",
    nameEN: "Web Technology",
    credit: 3,
    instructor: "อาจารย์อรรถวิท ชังคมานนท์",
    grade: ""
  },
  {
    code: "10700313",
    nameTH: "ภาษาอังกฤษเชิงวิทยาศาสตร์และนวัตกรรม",
    nameEN: "English for Science and Innovation",
    credit: 3,
    instructor: "อาจารย์ปิยธิดา ชัยวงค์",
    grade: ""
  }
];

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: initialCourses,
  droppedCourses: [],
  addCourse: (course) => set((state) => ({ 
    courses: [...state.courses, course] 
  })),
  dropCourse: (courseCode) => set((state) => {
    const courseToDrop = state.courses.find(c => c.code === courseCode);
    if (!courseToDrop) return state;
    
    return {
      courses: state.courses.filter(c => c.code !== courseCode),
      droppedCourses: [...state.droppedCourses, courseToDrop]
    };
  }),
  calculateGPA: () => {
    const state = get();
    const gradePoints: { [key: string]: number } = {
      'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 
      'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0
    };
    
    const totalCredits = state.courses.reduce((sum, course) => 
      course.grade ? sum + course.credit : sum, 0);
    
    const totalPoints = state.courses.reduce((sum, course) => 
      course.grade ? sum + (gradePoints[course.grade] * course.credit) : sum, 0);
    
    return totalCredits === 0 ? 0 : totalPoints / totalCredits;
  }
}));
