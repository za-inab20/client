import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import co1 from "../Images/co1.jpg";
import co3 from "../Images/co3.jpg";

function CourseCard({ image, title, duration, description }) {
  return (
    <div className="row align-items-center mb-5">
      <div className="col-md-6">
        <img src={image} alt={title} className="img-fluid rounded" />
      </div>
      <div className="col-md-6">
        <h3>{title}</h3>
        <p className="text-muted">{duration}</p>
        <p>{description}</p>
        <button className="btn btn-outline-secondary">Take the Course</button>
      </div>
    </div>
  );
}

function Courses() {
  const [searchTerm, setSearchTerm] = useState("");

  const courses = [
    {
      image: co1,
      title: "Fundamentals of Scrubs",
      duration: "A 6-week online course",
      description:
        "This course provides an in-depth understanding of the art and science of creating and using scrubs for skincare. From natural exfoliation techniques to crafting personalized scrubs, you'll gain the skills needed to enhance skin health and rejuvenation.",
    },
    {
      image: co3,
      title: "Doing A Magic Oil",
      duration: "A 4-week online course",
      description:
        "Unlock the secrets of crafting powerful, natural magic oils that can be used for skincare, haircare, and even relaxation. This course will teach you how to blend essential oils with other natural ingredients to create personalized oils for various beauty and wellness purposes.",
    },
  ];

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1>BORCELLE ONLINE COURSES</h1>

      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search courses by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Course Cards */}
      {filteredCourses.length > 0 ? (
        filteredCourses.map((course, index) => (
          <CourseCard
            key={index}
            image={course.image}
            title={course.title}
            duration={course.duration}
            description={course.description}
          />
        ))
      ) : (
        <p className="text-muted">No courses found matching your search.</p>
      )}
    </div>
  );
}

export default Courses;
