import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UpdateSubmissionDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: '9876543210' })
  @IsString()
  @MinLength(10)
  phoneNumber: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  emailAddress: string;
}

