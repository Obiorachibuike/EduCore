import {
  pgTable,
  text,
  uuid,
  timestamp,
  boolean,
  integer,
  numeric,
  jsonb,
  index,
  uniqueIndex,
  primaryKey,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const userRole = pgEnum("user_role", [
  "super_admin",
  "institution_admin",
  "teacher",
  "student",
  "parent",
  "accountant",
  "librarian",
  "hostel_manager",
  "transport_manager",
  "hr",
]);

export const subscriptionStatus = pgEnum("subscription_status", [
  "trial",
  "active",
  "past_due",
  "cancelled",
  "expired",
]);

export const paymentStatus = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
  "cancelled",
]);

export const attendanceStatus = pgEnum("attendance_status", [
  "present",
  "absent",
  "late",
  "excused",
]);

export const resultStatus = pgEnum("result_status", ["draft", "approved", "published", "archived"]);

export const institutions = pgTable(
  "institutions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    code: text("code").notNull().unique(),
    type: text("type").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    address: text("address"),
    logoUrl: text("logo_url"),
    settings: jsonb("settings").$type<Record<string, unknown>>().default({}),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("institutions_code_idx").on(t.code)]
);

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    passwordHash: text("password_hash").notNull(),
    emailVerified: boolean("email_verified").default(false).notNull(),
    phone: text("phone"),
    avatarUrl: text("avatar_url"),
    role: userRole("role").default("student").notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    mfaEnabled: boolean("mfa_enabled").default(false).notNull(),
    mfaSecret: text("mfa_secret"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("users_email_idx").on(t.email)]
);

export const memberships = pgTable(
  "memberships",
  {
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    role: userRole("role").notNull(),
    permissions: jsonb("permissions").$type<string[]>().default([]),
    isDefault: boolean("is_default").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.institutionId] })]
);

export const students = pgTable(
  "students",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    admissionNumber: text("admission_number").notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    dateOfBirth: timestamp("date_of_birth"),
    gender: text("gender"),
    bloodGroup: text("blood_group"),
    address: text("address"),
    classId: uuid("class_id"),
    enrollmentDate: timestamp("enrollment_date").defaultNow().notNull(),
    status: text("status").default("active").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("students_admission_idx").on(t.institutionId, t.admissionNumber),
    index("students_institution_idx").on(t.institutionId),
  ]
);

export const guardians = pgTable(
  "guardians",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    relationship: text("relationship").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    address: text("address"),
    isPrimary: boolean("is_primary").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("guardians_institution_idx").on(t.institutionId)]
);

export const staff = pgTable(
  "staff",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    employeeNumber: text("employee_number").notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    department: text("department"),
    designation: text("designation"),
    hireDate: timestamp("hire_date").defaultNow().notNull(),
    salary: numeric("salary", { precision: 12, scale: 2 }),
    status: text("status").default("active").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("staff_employee_idx").on(t.institutionId, t.employeeNumber),
    index("staff_institution_idx").on(t.institutionId),
  ]
);

export const academicYears = pgTable(
  "academic_years",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    startDate: timestamp("start_date").notNull(),
    endDate: timestamp("end_date").notNull(),
    isCurrent: boolean("is_current").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("academic_years_institution_idx").on(t.institutionId)]
);

export const academicPeriods = pgTable(
  "academic_periods",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    academicYearId: uuid("academic_year_id").references(() => academicYears.id, { onDelete: "cascade" }).notNull(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    startDate: timestamp("start_date").notNull(),
    endDate: timestamp("end_date").notNull(),
    isCurrent: boolean("is_current").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("academic_periods_institution_idx").on(t.institutionId)]
);

export const departments = pgTable(
  "departments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    code: text("code").notNull(),
    headId: uuid("head_id").references(() => staff.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("departments_institution_idx").on(t.institutionId)]
);

export const programmes = pgTable(
  "programmes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    departmentId: uuid("department_id").references(() => departments.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    code: text("code").notNull(),
    duration: integer("duration"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("programmes_institution_idx").on(t.institutionId)]
);

export const classes = pgTable(
  "classes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    programmeId: uuid("programme_id").references(() => programmes.id, { onDelete: "set null" }),
    classTeacherId: uuid("class_teacher_id").references(() => staff.id, { onDelete: "set null" }),
    capacity: integer("capacity"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("classes_institution_idx").on(t.institutionId)]
);

export const courses = pgTable(
  "courses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    code: text("code").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    credits: integer("credits"),
    departmentId: uuid("department_id").references(() => departments.id, { onDelete: "set null" }),
    teacherId: uuid("teacher_id").references(() => staff.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("courses_institution_idx").on(t.institutionId)]
);

export const enrollments = pgTable(
  "enrollments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    classId: uuid("class_id").references(() => classes.id, { onDelete: "cascade" }),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "cascade" }),
    academicYearId: uuid("academic_year_id").references(() => academicYears.id, { onDelete: "cascade" }),
    enrolledAt: timestamp("enrolled_at").defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("enrollments_institution_idx").on(t.institutionId)]
);

export const attendanceSessions = pgTable(
  "attendance_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "cascade" }),
    classId: uuid("class_id").references(() => classes.id, { onDelete: "cascade" }),
    date: timestamp("date").notNull(),
    startTime: timestamp("start_time"),
    endTime: timestamp("end_time"),
    qrCode: text("qr_code"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("attendance_sessions_institution_idx").on(t.institutionId)]
);

export const attendanceRecords = pgTable(
  "attendance_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    sessionId: uuid("session_id").references(() => attendanceSessions.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    status: attendanceStatus("status").notNull(),
    markedBy: uuid("marked_by").references(() => users.id, { onDelete: "set null" }),
    markedAt: timestamp("marked_at").defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("attendance_records_institution_idx").on(t.institutionId)]
);

export const assessments = pgTable(
  "assessments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    type: text("type").notNull(),
    maxScore: numeric("max_score", { precision: 6, scale: 2 }).notNull(),
    weight: numeric("weight", { precision: 5, scale: 2 }),
    date: timestamp("date"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("assessments_institution_idx").on(t.institutionId)]
);

export const examinations = pgTable(
  "examinations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    academicPeriodId: uuid("academic_period_id").references(() => academicPeriods.id, { onDelete: "cascade" }),
    startDate: timestamp("start_date"),
    endDate: timestamp("end_date"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("examinations_institution_idx").on(t.institutionId)]
);

export const results = pgTable(
  "results",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "cascade" }),
    assessmentId: uuid("assessment_id").references(() => assessments.id, { onDelete: "set null" }),
    examinationId: uuid("examination_id").references(() => examinations.id, { onDelete: "set null" }),
    score: numeric("score", { precision: 6, scale: 2 }).notNull(),
    grade: text("grade"),
    remark: text("remark"),
    status: resultStatus("status").default("draft").notNull(),
    approvedBy: uuid("approved_by").references(() => users.id, { onDelete: "set null" }),
    approvedAt: timestamp("approved_at"),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("results_institution_idx").on(t.institutionId)]
);

export const gradingScales = pgTable(
  "grading_scales",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    minScore: numeric("min_score", { precision: 6, scale: 2 }).notNull(),
    maxScore: numeric("max_score", { precision: 6, scale: 2 }).notNull(),
    grade: text("grade").notNull(),
    remark: text("remark"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("grading_scales_institution_idx").on(t.institutionId)]
);

export const invoices = pgTable(
  "invoices",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    invoiceNumber: text("invoice_number").notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    paidAmount: numeric("paid_amount", { precision: 12, scale: 2 }).default("0"),
    currency: text("currency").default("NGN").notNull(),
    status: paymentStatus("status").default("pending").notNull(),
    dueDate: timestamp("due_date"),
    description: text("description"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("invoices_number_idx").on(t.institutionId, t.invoiceNumber),
    index("invoices_institution_idx").on(t.institutionId),
  ]
);

export const invoiceItems = pgTable(
  "invoice_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    invoiceId: uuid("invoice_id").references(() => invoices.id, { onDelete: "cascade" }).notNull(),
    description: text("description").notNull(),
    quantity: integer("quantity").default(1).notNull(),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    total: numeric("total", { precision: 12, scale: 2 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("invoice_items_invoice_idx").on(t.invoiceId)]
);

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    invoiceId: uuid("invoice_id").references(() => invoices.id, { onDelete: "cascade" }),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    currency: text("currency").default("NGN").notNull(),
    provider: text("provider").notNull(),
    providerReference: text("provider_reference").notNull(),
    status: paymentStatus("status").default("pending").notNull(),
    paidAt: timestamp("paid_at"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("payments_provider_ref_idx").on(t.provider, t.providerReference),
    index("payments_institution_idx").on(t.institutionId),
  ]
);

export const paymentAllocations = pgTable(
  "payment_allocations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    paymentId: uuid("payment_id").references(() => payments.id, { onDelete: "cascade" }).notNull(),
    invoiceId: uuid("invoice_id").references(() => invoices.id, { onDelete: "cascade" }).notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("payment_allocations_payment_idx").on(t.paymentId)]
);

export const payroll = pgTable(
  "payroll",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    staffId: uuid("staff_id").references(() => staff.id, { onDelete: "cascade" }).notNull(),
    period: text("period").notNull(),
    basicSalary: numeric("basic_salary", { precision: 12, scale: 2 }).notNull(),
    allowances: numeric("allowances", { precision: 12, scale: 2 }).default("0"),
    deductions: numeric("deductions", { precision: 12, scale: 2 }).default("0"),
    netSalary: numeric("net_salary", { precision: 12, scale: 2 }).notNull(),
    status: paymentStatus("status").default("pending").notNull(),
    paidAt: timestamp("paid_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("payroll_institution_idx").on(t.institutionId)]
);

export const libraryBooks = pgTable(
  "library_books",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    isbn: text("isbn"),
    title: text("title").notNull(),
    author: text("author"),
    category: text("category"),
    copies: integer("copies").default(1).notNull(),
    available: integer("available").default(1).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("library_books_institution_idx").on(t.institutionId)]
);

export const libraryTransactions = pgTable(
  "library_transactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    bookId: uuid("book_id").references(() => libraryBooks.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }),
    staffId: uuid("staff_id").references(() => staff.id, { onDelete: "cascade" }),
    borrowedAt: timestamp("borrowed_at").defaultNow().notNull(),
    dueAt: timestamp("due_at").notNull(),
    returnedAt: timestamp("returned_at"),
    status: text("status").default("borrowed").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("library_transactions_institution_idx").on(t.institutionId)]
);

export const hostels = pgTable(
  "hostels",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    type: text("type").notNull(),
    capacity: integer("capacity").notNull(),
    occupied: integer("occupied").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("hostels_institution_idx").on(t.institutionId)]
);

export const hostelAllocations = pgTable(
  "hostel_allocations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    hostelId: uuid("hostel_id").references(() => hostels.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    roomNumber: text("room_number"),
    allocatedAt: timestamp("allocated_at").defaultNow().notNull(),
    vacatedAt: timestamp("vacated_at"),
    status: text("status").default("active").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("hostel_allocations_institution_idx").on(t.institutionId)]
);

export const transportRoutes = pgTable(
  "transport_routes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    name: text("name").notNull(),
    description: text("description"),
    vehicleNumber: text("vehicle_number"),
    driverName: text("driver_name"),
    capacity: integer("capacity"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("transport_routes_institution_idx").on(t.institutionId)]
);

export const transportAllocations = pgTable(
  "transport_allocations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    routeId: uuid("route_id").references(() => transportRoutes.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    allocatedAt: timestamp("allocated_at").defaultNow().notNull(),
    status: text("status").default("active").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("transport_allocations_institution_idx").on(t.institutionId)]
);

export const lmsCourses = pgTable(
  "lms_courses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    courseId: uuid("course_id").references(() => courses.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description"),
    content: jsonb("content").$type<Record<string, unknown>>().default({}),
    isPublished: boolean("is_published").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("lms_courses_institution_idx").on(t.institutionId)]
);

export const digitalIds = pgTable(
  "digital_ids",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
    idNumber: text("id_number").notNull(),
    qrCode: text("qr_code"),
    issuedAt: timestamp("issued_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at"),
    status: text("status").default("active").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("digital_ids_number_idx").on(t.institutionId, t.idNumber)]
);

export const certificates = pgTable(
  "certificates",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    studentId: uuid("student_id").references(() => students.id, { onDelete: "cascade" }).notNull(),
    type: text("type").notNull(),
    title: text("title").notNull(),
    issuedAt: timestamp("issued_at").defaultNow().notNull(),
    certificateUrl: text("certificate_url"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("certificates_institution_idx").on(t.institutionId)]
);

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),
    channel: text("channel").notNull(),
    isRead: boolean("is_read").default(false).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("notifications_institution_idx").on(t.institutionId)]
);

export const aiAnalytics = pgTable(
  "ai_analytics",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    type: text("type").notNull(),
    input: jsonb("input").$type<Record<string, unknown>>().notNull(),
    output: jsonb("output").$type<Record<string, unknown>>().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("ai_analytics_institution_idx").on(t.institutionId)]
);

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }).notNull(),
    plan: text("plan").notNull(),
    status: subscriptionStatus("status").default("trial").notNull(),
    studentCount: integer("student_count").default(0).notNull(),
    pricePerStudent: numeric("price_per_student", { precision: 10, scale: 2 }),
    startDate: timestamp("start_date").defaultNow().notNull(),
    endDate: timestamp("end_date"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("subscriptions_institution_idx").on(t.institutionId)]
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    institutionId: uuid("institution_id").references(() => institutions.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: uuid("entity_id"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("audit_logs_institution_idx").on(t.institutionId)]
);

export const webhookEvents = pgTable(
  "webhook_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    provider: text("provider").notNull(),
    eventId: text("event_id").notNull(),
    eventType: text("event_type").notNull(),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
    processed: boolean("processed").default(false).notNull(),
    processedAt: timestamp("processed_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("webhook_events_provider_idx").on(t.provider, t.eventId)]
);

export const idempotencyRecords = pgTable(
  "idempotency_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    key: text("key").notNull().unique(),
    requestHash: text("request_hash").notNull(),
    response: jsonb("response").$type<Record<string, unknown>>(),
    status: text("status").default("processing").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at"),
  },
  (t) => [uniqueIndex("idempotency_records_key_idx").on(t.key)]
);

export const usersRelations = relations(users, ({ many }) => ({ memberships: many(memberships) }));
export const institutionsRelations = relations(institutions, ({ many }) => ({ memberships: many(memberships) }));
