import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { UpdateSubmissionDto } from './dto/update-submission.dto';
import { SubmissionService } from './submission.service';

@ApiTags('submissions')
@Controller('submission')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post()
  create(@Body() dto: CreateSubmissionDto) {
    return this.submissionService.createSubmission(
      dto.fullName,
      dto.phoneNumber,
      dto.emailAddress,
    );
  }

  @Get()
  findAll() {
    return this.submissionService.getAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.submissionService.getById(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSubmissionDto) {
    return this.submissionService.updateSubmission(
      id,
      dto.fullName,
      dto.phoneNumber,
      dto.emailAddress,
    );
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.submissionService.deleteSubmission(id);
  }
}
