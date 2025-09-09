import { useCourseStore } from '../store/courseStore';

const CourseDrop = () => {
  const droppedCourses = useCourseStore(state => state.droppedCourses);

  if (droppedCourses.length === 0) {
    return null;
  }

  return (
    <div className="dropped-courses">
      <h2>รายวิชาที่ถอน</h2>
      <table>
        <thead>
          <tr>
            <th>รหัสวิชา</th>
            <th>ชื่อวิชา (ไทย)</th>
            <th>ชื่อวิชา (อังกฤษ)</th>
            <th>หน่วยกิต</th>
            <th>อาจารย์ผู้สอน</th>
          </tr>
        </thead>
        <tbody>
          {droppedCourses.map(course => (
            <tr key={course.code}>
              <td>{course.code}</td>
              <td>{course.nameTH}</td>
              <td>{course.nameEN}</td>
              <td>{course.credit}</td>
              <td>{course.instructor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseDrop;
