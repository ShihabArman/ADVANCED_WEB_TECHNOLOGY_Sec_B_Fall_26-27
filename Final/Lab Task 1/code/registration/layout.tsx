import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({children}: {children: React.ReactNode})
{
  return(
    <div className="registration">

      <nav className="sidebar">
        <h1>AIUB</h1>
        <p>Course Registration System</p>

        <hr/>

        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Offered Courses</Link>
        <Link href="/registration/courses/CSC-2211">Course Details</Link>
        <Link href="/registration/register">Registration</Link>

        <div className="sidebarFooter">
          <p>Student Portal</p>
          <p>Fall 2026-27</p>
        </div>
      </nav>

      <div className="content">
        {children}
      </div>

    </div>
  )
}