import Link from "next/link";
import {initialCourses, MAX_SEATS} from "../data";

function CourseRow({code,name,credits,prereq,enrolled}: {code:string; name:string; credits:number; prereq:string[]; enrolled:number})
{
  return(
    <tr>
      <td>
        <Link className="courseCode" href={"/registration/courses/"+code.replace(" ","-")}>
          {code}
        </Link>
      </td>
      <td>{name}</td>
      <td>{credits}</td>
      <td>{prereq.length===0 ? "None" : prereq.join(", ")}</td>
      <td>{enrolled}/{MAX_SEATS}</td>
      <td className={enrolled===MAX_SEATS ? "full" : "available"}>
        {enrolled===MAX_SEATS ? "FULL" : MAX_SEATS-enrolled+" seats left"}
      </td>
    </tr>
  )
}

export default function CoursesPage(){
  return (
    <main>
      <h1>Offered Courses</h1>
      <table className="courseTable">
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c)=>(
            <CourseRow key={c.code} code={c.code} name={c.name} credits={c.credits} prereq={c.prereq} enrolled={c.enrolled}/>
          ))}
        </tbody>
      </table>
    </main>
  )
}