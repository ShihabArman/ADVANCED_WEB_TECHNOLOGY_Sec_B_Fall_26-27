import Link from "next/link";
import {student, MAX_CREDITS, MAX_SEATS} from "./data";

function Header(){
  return <h1>AIUB Course Registration System</h1>;
}

function StudentInfo()
{
  return(
    <div className="studentInfo">
      <h2>Welcome, {student.name}</h2>
      <p>Student ID: {student.id}</p>
      <h3>Completed Courses</h3>
      {student.completed.map((c)=>(<p key={c}>{c}</p>))}
    </div>
  )
}

function Rules()
{
  return(
    <div className="rules">
      <h2>Registration Rules</h2>
      <p>1. A course cannot be taken twice.</p>
      <p>2. All prerequisites must be completed.</p>
      <p>3. Maximum {MAX_SEATS} students per course.</p>
      <p>4. Maximum {MAX_CREDITS} credits per student.</p>
    </div>
  )
}

export default function RegistrationPage(){
  return (
    <main>
      <Header/>
      <StudentInfo/>
      <Rules/>
      <Link className="startButton" href="/registration/register">
        Start Registration
      </Link>
    </main>
  )
}