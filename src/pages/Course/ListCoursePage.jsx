import {listCourses} from "../../services/courseService.js";
import {useEffect, useState} from "react";
import CourseCard from "../../components/Course/CourseCard.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";

const ListCoursePage = () => {

    const[courses,setCourses]=useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            const result = await listCourses();
            if (result.success) {
                setCourses(result.response);
            }
        };
        fetchCourses();
    }, []);

    return(
        <>
            <Navbar/>
            <h2>COURSES</h2>
            {
                courses.map(course => (
                    <CourseCard key={course.id} course={course}/>
                ))
            }
        </>
    )

}

export default ListCoursePage;