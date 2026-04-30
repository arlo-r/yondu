export interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  remote_type: "remote" | "On-site" | "Hybrid";
  platform: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  applied_at: string;
  updated_at: string;
  resume_name: string;
}

export interface JobFilters {
  search: string;
  platform: string;
  status: string;
  resume_name: string;
  location: string;
}