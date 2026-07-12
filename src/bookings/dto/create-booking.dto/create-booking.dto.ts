import { IsEmail, IsNotEmpty, IsNumber, } from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty()
  customerName!: string;

  @IsEmail()
  customerEmail!: string;

  @IsNotEmpty()
  bookingDate!: string;

  @IsNotEmpty()
  bookingTime!: string;

  @IsNumber()
  serviceId!: number;
}