export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  role: number;
}

export interface AuthResponse {
  token: string;
  fullName: string;
  email: string;
  role: string;
  userId: number;
}

export interface UserDto {
  id: number;
  fullName: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface StudentProfileDto {
  id: number;
  userId: number;
  fullName: string;
  email: string;
  university: string;
  department: string;
  studentId: string;
  gpa: number;
  graduationYear: number;
  resumeUrl?: string;
  skills?: string;
  phone?: string;
}

export interface UpdateStudentProfileDto {
  university: string;
  department: string;
  studentId: string;
  gpa: number;
  graduationYear: number;
  resumeUrl?: string;
  skills?: string;
  phone?: string;
}

export interface CompanyProfileDto {
  id: number;
  userId: number;
  companyName: string;
  industry: string;
  website?: string;
  description?: string;
  address?: string;
  contactPhone?: string;
  logoUrl?: string;
}

export interface UpdateCompanyProfileDto {
  companyName: string;
  industry: string;
  website?: string;
  description?: string;
  address?: string;
  contactPhone?: string;
  logoUrl?: string;
}

export interface FacultyProfileDto {
  id: number;
  userId: number;
  fullName: string;
  email: string;
  department: string;
  designation: string;
  specialization?: string;
  phone?: string;
}

export interface InternshipDto {
  id: number;
  title: string;
  description: string;
  companyName: string;
  location: string;
  department: string;
  startDate: string;
  endDate: string;
  applicationDeadline: string;
  maxApplicants: number;
  stipend?: string;
  requiredSkills?: string;
  eligibilityCriteria?: string;
  status: string;
  applicationCount: number;
  createdAt: string;
}

export interface CreateInternshipDto {
  title: string;
  description: string;
  location: string;
  department: string;
  startDate: string;
  endDate: string;
  applicationDeadline: string;
  maxApplicants: number;
  stipend?: string;
  requiredSkills?: string;
  eligibilityCriteria?: string;
}

export interface ApplicationDto {
  id: number;
  studentProfileId: number;
  studentName: string;
  studentEmail: string;
  internshipId: number;
  internshipTitle: string;
  companyName: string;
  coverLetter?: string;
  status: string;
  reviewNotes?: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface CreateApplicationDto {
  internshipId: number;
  coverLetter?: string;
}

export interface UpdateApplicationStatusDto {
  status: number;
  reviewNotes?: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalCompanies: number;
  totalInternships: number;
  openInternships: number;
  totalApplications: number;
  pendingApplications: number;
  acceptedApplications: number;
  rejectedApplications: number;
}

export interface ReportDto {
  reportTitle: string;
  generatedAt: string;
  stats: DashboardStats;
  topCompanies: CompanyReportItem[];
  departmentWise: DepartmentReportItem[];
}

export interface CompanyReportItem {
  companyName: string;
  internshipCount: number;
  applicationCount: number;
  selectionCount: number;
}

export interface DepartmentReportItem {
  department: string;
  studentCount: number;
  applicationCount: number;
  selectionCount: number;
}
