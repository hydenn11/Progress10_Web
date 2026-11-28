export class CreateJobDto {
  title: string;
  company: string;
  logo?: string;
  location: string;
  categoryKey: string;
  categoryLabel?: string;
  type: string;
  salary: string;
  description?: string;
  applicants?: string;
  deadline?: string;
  isClosed?: boolean;
}
