import { useState } from 'react';
import { useCourseStore } from '../store/courseStore';

const CourseForm = () => {
  const addCourse = useCourseStore(state => state.addCourse);
  const [formData, setFormData] = useState({
    code: '',
    nameTH: '',
    nameEN: '',
    credit: 3,
    instructor: '',
    grade: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse(formData);
    setFormData({
      code: '',
      nameTH: '',
      nameEN: '',
      credit: 3,
      instructor: '',
      grade: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="course-form">
      <h2>เพิ่มรายวิชา</h2>
      <div className="form-group">
        <input
          type="text"
          name="code"
          placeholder="รหัสวิชา"
          value={formData.code}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          name="nameTH"
          placeholder="ชื่อวิชา (ภาษาไทย)"
          value={formData.nameTH}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          name="nameEN"
          placeholder="ชื่อวิชา (English)"
          value={formData.nameEN}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="number"
          name="credit"
          placeholder="หน่วยกิต"
          value={formData.credit}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          name="instructor"
          placeholder="อาจารย์ผู้สอน"
          value={formData.instructor}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit">เพิ่มรายวิชา</button>
    </form>
  );
};

export default CourseForm;
