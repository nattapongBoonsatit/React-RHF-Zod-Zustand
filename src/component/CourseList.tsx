import { useCourseStore } from '../store/courseStore';

const DropButton = ({ courseCode }: { courseCode: string }) => {
  const dropCourse = useCourseStore(state => state.dropCourse);
  return (
    <button onClick={() => dropCourse(courseCode)} className="drop-button">
      ถอนรายวิชา
    </button>
  );
};

const CourseList = () => {
  const courses = useCourseStore(state => state.courses);
  const gpa = useCourseStore(state => state.calculateGPA);

  return (
    <div className="course-list">
      <h2>รายวิชาที่ลงทะเบียน</h2>
      <div className="gpa-display">
        <strong>GPA: {gpa().toFixed(2)}</strong>
      </div>
      <table>
        <thead>
          <tr>
            <th>รหัสวิชา</th>
            <th>ชื่อวิชา (ไทย)</th>
            <th>ชื่อวิชา (อังกฤษ)</th>
            <th>หน่วยกิต</th>
            <th>อาจารย์ผู้สอน</th>
            <th>เกรด</th>
            <th>การดำเนินการ</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course.code}>
              <td>{course.code}</td>
              <td>{course.nameTH}</td>
              <td>{course.nameEN}</td>
              <td>{course.credit}</td>
              <td>{course.instructor}</td>
              <td>{course.grade}</td>
              <td>
                <DropButton courseCode={course.code} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;
