import Link from "next/link";

export default function RegistrationLayout({children}: {children: React.ReactNode})
{
  return(
    <div>
      <nav>
        <Link href="/registration">Home</Link>
        {" | "}
        <Link href="/registration/courses">Courses</Link>
        {" | "}
        <Link href="/registration/courses/CSC-2211">Course Details</Link>
        {" | "}
        <Link href="/registration/register">Register</Link>
      </nav>
      <hr/>
      {children}
    </div>
  )
}