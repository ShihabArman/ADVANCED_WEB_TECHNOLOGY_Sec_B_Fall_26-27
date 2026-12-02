# Advanced Web Technology — Section B, Fall 2026-27
 
This repository holds my work for the Advanced Web Technology course at AIUB. Each folder is one part of the course.
 
## Student Information
 
- **Name:** Md Shihab Arman
- **Student ID:** 23-53398-3
- **Section:** B
- **Course:** Advanced Web Technology
- **Semester:** Fall 2026-27
## Repository Structure
 
```text
.
├── Mid_Term/
│   ├── Lab_Task_01/
│   │   └── product-management/     NestJS API for products and employees
│   └── Practice/                   small JavaScript practice file and screenshots
├── Final/
│   └── Lab Task 1/
│       ├── code/registration/      Next.js pages for course registration
│       └── screenshots/            screenshots of every page and rule
└── README.md
```
 
## Projects at a Glance
 
| Part | Project | Main tools | What it does |
|---|---|---|---|
| Mid Term | Product Management API | NestJS, TypeScript, PostgreSQL, TypeORM | Create, read, update, and delete products and employees |
| Final | AIUB Course Registration System | Next.js, React, TypeScript, CSS | Let a student take and drop courses with rule checks |
 
---
 
## Mid Term — Lab Task 01: Product Management API
 
A REST API built with NestJS. It manages products and employees and saves them in a PostgreSQL database.
 
**Folder:** `Mid_Term/Lab_Task_01/product-management/`
 
### Technologies Used
 
- Node.js
- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- class-validator
- pnpm
- Postman
- Jest (unit tests for the controllers and services)
### How to Run
 
1. Install Node.js, pnpm, and PostgreSQL.
2. Create a database named `product_management`.
3. Go into the project folder and install the packages:
```bash
cd Mid_Term/Lab_Task_01/product-management
pnpm install
```
 
4. Create a `.env` file in that folder. A sample is in `.env.example`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_local_postgres_password
DB_DATABASE=product_management
PORT=3000
```
 
5. Start the server:
```bash
pnpm run start:dev
```
 
The API runs at `http://localhost:3000`. Do not commit the `.env` file. It holds a password.
 
### Product Endpoints
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product by ID |
| PATCH | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |
 
Product fields: `id`, `name`, `category`, `price`, and `quantity`.
 
### Employee Endpoints
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/employees` | Create an employee |
| GET | `/employees` | Get all employees |
| GET | `/employees/:id` | Get one employee by ID |
| PATCH | `/employees/:id` | Update an employee |
| DELETE | `/employees/:id` | Delete an employee |
 
Employee fields: `id`, `name`, `email`, `phone`, `password`, `age`, and `yearsOfWorking`.
 
### Validation and Errors
 
- DTO classes check the data in every request.
- A wrong ID (not a whole number) is rejected by the integer parsing pipe.
- A record that does not exist returns a not-found response.
### Screenshots
 
Postman screenshots are in `Mid_Term/Lab_Task_01/product-management/screenshots/`:
 
| File | What it shows |
|---|---|
| `01-create.png` | Create a record |
| `02-get-all.png` | Get all records |
| `03-get-by-id.png` | Get one record by ID |
| `04-update.png` | Update a record |
| `06-delete.png` | Delete a record |
| `07-confirm-delete.png` | Check that the record is gone |
 
### Note
 
The employee `password` field is there because the lab asks for it. Use dummy passwords only for testing.
 
---
 
## Mid Term — Practice
 
**Folder:** `Mid_Term/Practice/`
 
A small JavaScript file (`practice.js`) that works with a list of subjects and marks. It adds up the marks, finds the average, and gives a grade. The folder also has two screenshots of the output.
 
Run it with:
 
```bash
node Mid_Term/Practice/practice.js
```
 
---
 
## Final — Lab Task 1: AIUB Course Registration System
 
A small web app where a student can see offered courses, read course details, and register for courses. The app checks the registration rules before it adds a course.
 
**Folder:** `Final/Lab Task 1/`
 
### Technologies Used
 
- Next.js (App Router)
- React
- TypeScript
- CSS (`registration.css`)
### Pages
 
| Page | Route | What it shows |
|---|---|---|
| Home | `/registration` | Student info, completed courses, and the four rules |
| Offered Courses | `/registration/courses` | A table of all courses with seats and status |
| Course Details | `/registration/courses/CSC-2211` | One course, its seats, and whether the student is eligible |
| Registration | `/registration/register` | Take or drop courses, see messages and total credits |
 
If the course code in the address is wrong, the app shows a not-found page.
 
### Registration Rules
 
1. A course cannot be taken twice.
2. All prerequisites must be completed first.
3. A course can have at most 40 students.
4. A student can take at most 17 credits.
Each rule shows a clear message. A green message means success. A red message means a rule stopped the action.
 
### Files
 
| File | Purpose |
|---|---|
| `layout.tsx` | Sidebar and page frame shared by all pages |
| `page.tsx` | Home page |
| `courses/page.tsx` | Offered courses table |
| `courses/[code]/page.tsx` | Course details page |
| `register/page.tsx` | Take and drop courses, and the rule checks |
| `data.ts` | Student data, course list, seat limit, and credit limit |
| `registration.css` | Styles for the whole section |
 
### How to Run
 
The `registration` folder is one section of a Next.js app. To try it:
 
1. Create a Next.js app with TypeScript and the App Router.
2. Copy `Final/Lab Task 1/code/registration/` into the `app/` folder of that app.
3. Start the app and open `http://localhost:3000/registration`:
```bash
npm run dev
```
 
### Screenshots
 
Screenshots are in `Final/Lab Task 1/screenshots/`:
 
| File | What it shows |
|---|---|
| `ss01_home.png` | Home page |
| `ss02_courses.png` | Offered courses table |
| `ss03_detail.png` | Course details page |
| `ss04_notfound.png` | Not-found page for a wrong course code |
| `ss05_register_1.png`, `ss05_register_2.png` | Registration page |
| `ss06_success_1.png`, `ss06_success_2.png` | Courses registered successfully |
| `ss07_duplicate.png` | Rule 1: course already taken |
| `ss08_prereq.png` | Rule 2: prerequisite missing |
| `ss09_full.png` | Rule 3: course is full |
| `ss10_credit.png` | Rule 4: credit limit reached |
| `ss11_drop_final.png` | Dropping a course and the final state |
| `ss12_code.png` | Code |
 
---
 
## Commit Style
 
Commit messages follow the Conventional Commits style, such as `feat:`, `fix:`, `docs:`, and `style:`. The first line starts with a lowercase letter and ends with a period.
 
