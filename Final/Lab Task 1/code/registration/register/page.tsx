"use client";
import { useState } from "react";
import {student, initialCourses, MAX_CREDITS, MAX_SEATS} from "../data";

function CourseRow({code,name,credits,prereq,enrolled,takeCourse}: {code:string; name:string; credits:number; prereq:string[]; enrolled:number; takeCourse:(code:string)=>void})
{
  return(
    <tr>
      <td>{code}</td>
      <td>{name}</td>
      <td>{credits}</td>
      <td>{prereq.length===0 ? "None" : prereq.join(", ")}</td>
      <td>{enrolled}/{MAX_SEATS}</td>
      <td>{enrolled===MAX_SEATS ? "FULL" : MAX_SEATS-enrolled+" seats left"}</td>
      <td><button onClick={()=>takeCourse(code)}>Take</button></td>
    </tr>
  )
}

function RegisteredCourse({code,name,credits,dropCourse}: {code:string; name:string; credits:number; dropCourse:(code:string)=>void})
{
  return(
    <div>
      <p>{code} - {name} ({credits} cr)</p>
      <button onClick={()=>dropCourse(code)}>Drop</button>
    </div>
  )
}

export default function RegisterPage(){

  const [courses,setCourses] = useState(initialCourses);

  const [registered,setRegistered] = useState<typeof initialCourses>([]);

  const [message,setMessage] = useState("");

  const [success,setSuccess] = useState(false);

  const totalCredits = registered.reduce((sum,c)=>sum+c.credits,0);

  function takeCourse(code:string){

    const course = courses.find((c)=>c.code===code);

    if(!course) return;

    // Rule 1: No duplicate
    if(registered.find((c)=>c.code===code)){
      setMessage("You have already taken "+code+".");
      setSuccess(false);
      return;
    }

    // Rule 2: Prerequisite
    const missing = course.prereq.find((p)=>!student.completed.includes(p));

    if(missing){
      setMessage("Cannot take "+code+". Prerequisite not completed: "+missing+".");
      setSuccess(false);
      return;
    }

    // Rule 3: Seat limit
    if(course.enrolled>=MAX_SEATS){
      setMessage(code+" is FULL (40/40).");
      setSuccess(false);
      return;
    }

    // Rule 4: Credit limit
    if(totalCredits+course.credits>MAX_CREDITS){
      setMessage("Cannot take "+code+". Credit limit is 17 (you have "+totalCredits+" cr).");
      setSuccess(false);
      return;
    }

    setRegistered([...registered,course]);

    setCourses(courses.map((c)=>c.code===code ? {...c,enrolled:c.enrolled+1} : c));

    setMessage(code+" registered successfully.");
    setSuccess(true);
  }

  function dropCourse(code:string){

    setRegistered(registered.filter((c)=>c.code!==code));

    setCourses(courses.map((c)=>c.code===code ? {...c,enrolled:c.enrolled-1} : c));

    setMessage(code+" dropped successfully.");
    setSuccess(true);
  }

  return (
    <main>
      <h1>Course Registration</h1>
      <h3>{student.name}</h3>
      <p>Student ID: {student.id}</p>
      <p>Completed Courses: {student.completed.join(", ")}</p>

      <h2>Offered Courses</h2>

      <table>
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((c)=>(
            <CourseRow key={c.code} code={c.code} name={c.name} credits={c.credits} prereq={c.prereq} enrolled={c.enrolled} takeCourse={takeCourse}/>
          ))}
        </tbody>
      </table>

      {message!=="" && <p style={{color:success ? "green" : "red"}}>{message}</p>}

      <h2>Registered Courses ({registered.length})</h2>

      {registered.length===0 && <p>No courses registered.</p>}

      {registered.map((c)=>(
        <RegisteredCourse key={c.code} code={c.code} name={c.name} credits={c.credits} dropCourse={dropCourse}/>
      ))}

      <h3>Total credits: {totalCredits} / {MAX_CREDITS}</h3>
    </main>
  )
}