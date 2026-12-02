import Link from "next/link";
import {notFound} from "next/navigation";
import {student, initialCourses, MAX_SEATS} from "../../data";

export const instant = false;

export default async function CourseDetails({params}: {params: Promise<{code:string}>})
{
  const {code} = await params;

  const course = initialCourses.find((c)=>c.code.replace(" ","-")===code);

  if(!course) notFound();

  const missing = course.prereq.find((p)=>!student.completed.includes(p));

  return(
    <main>
      <h1>Course Details</h1>

      <div className="courseDetails">
        <h2>{course.name}</h2>
        <p>Course Code: {course.code}</p>
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length===0 ? "None" : course.prereq.join(", ")}</p>
        <p>Seats: {course.enrolled}/{MAX_SEATS}</p>

        <p className={course.enrolled===MAX_SEATS ? "full" : "available"}>
          {course.enrolled===MAX_SEATS ? "FULL" : MAX_SEATS-course.enrolled+" seats left"}
        </p>

        <p className={missing ? "notEligible" : "eligible"}>
          {missing ? "Not eligible: missing "+missing : "Eligible"}
        </p>
      </div>

      <Link className="startButton" href="/registration/courses">
        Back to Courses
      </Link>
    </main>
  )
}