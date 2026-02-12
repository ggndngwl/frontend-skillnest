import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../pages/CourseDetail.css";

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await API.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCourse();
  }, [id]);

  if (!course) return <p>Loading...</p>;

  return (
    <div className="course-detail">
      <img
        src={require(`../assets/courses/${course.image}`)}
        alt={course.title}
      />

      <div className="course-info">
        <h2>{course.title}</h2>
        <p>{course.description}</p>
        <h3>Price: ₹{course.price}</h3>
        <button className="enroll-btn">Enroll Now</button>
      </div>
    </div>
  );
}

export default CourseDetail;
