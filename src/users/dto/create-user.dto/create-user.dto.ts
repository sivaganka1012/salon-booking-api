import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Sivaganka Sivaneswaran',
    description: 'Full name of the user',
  })
  @IsNotEmpty({
    message: 'Full name is required',
  })
  fullName!: string;

  @ApiProperty({
    example: 'sivaganka2026@gmail.com',
    description: 'User email address',
  })
  @IsEmail({}, {
    message: 'Please enter a valid email address',
  })
  email!: string;

  @ApiProperty({
    example: '123456',
    description: 'Password must be at least 6 characters',
    minLength: 6,
  })
  @MinLength(6, {
    message: 'Password must be at least 6 characters long',
  })
  password!: string;
}