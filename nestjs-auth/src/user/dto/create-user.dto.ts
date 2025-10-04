import { AuthMethod } from '@prisma/__generated__'
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength
} from 'class-validator'

export class CreateUserDto {
  @IsString({ message: 'Email должнен быть строкой.' })
  @IsEmail({}, { message: 'Некорректный формат email.' })
  @IsNotEmpty({ message: 'Email обязателен для заполнения.' })
  email: string

  @IsString({ message: 'Пароль должен быть строкой.' })
  @IsNotEmpty({ message: 'Пароль обязателен для заполнения.' })
  @MinLength(6, { message: 'Пароль должен содержать минимум 6 символов.' })
  password: string

  @IsString({ message: 'Имя должно быть строкой.' })
  @IsNotEmpty({ message: 'Имя обязательно для заполнения.' })
  displayName: string

  @IsString({ message: 'Аватар должен быть строкой.' })
  @IsNotEmpty({ message: 'Аватар обязателен для заполнения.' })
  picture: string

  method: AuthMethod

  @IsBoolean({ message: 'isTwoFactorEnabled должно быть булевым значением.' })
  isVerified: boolean
}
