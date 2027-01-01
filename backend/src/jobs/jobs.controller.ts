import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { JobsService } from './jobs.service.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get('statistics')
  getStatistics() {
    return this.jobsService.getStatistics();
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('categoryKey') categoryKey?: string,
    @Query('type') type?: string,
  ) {
    return this.jobsService.findAll(search, categoryKey, type);
  }

  @Get('filter')
  filter(
    @Query('search') search?: string,
    @Query('company') company?: string,
    @Query('categoryKey') categoryKey?: string,
    @Query('type') type?: string,
    @Query('location') location?: string,
    @Query('isClosed') isClosed?: string,
  ) {
    const parsedIsClosed =
      isClosed === 'true' ? true : isClosed === 'false' ? false : undefined;

    return this.jobsService.filterJobs({
      search,
      company,
      categoryKey,
      type,
      location,
      isClosed: parsedIsClosed,
    });
  }
  
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.findOne(id);
  }

  @Post()
  create(@Body() createJobDto: CreateJobDto) {
    return this.jobsService.create(createJobDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateJobDto: UpdateJobDto,
  ) {
    return this.jobsService.update(id, updateJobDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.remove(id);
  }
}
