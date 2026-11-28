import { CreateJobDto } from './create-job.dto.js';

export class UpdateJobDto implements Partial<CreateJobDto> {
  title?: string;
  company?: string;
  logo?: string;
  location?: string;
  categoryKey?: string;
  categoryLabel?: string;
  type?: string;
  salary?: string;
  description?: string;
  applicants?: string;
  deadline?: string;
  isClosed?: boolean;
}
