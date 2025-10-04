import { IsEmail, IsString } from 'class-validator'

export class ResetPasswordDto {
  @IsString({ message: 'Поле email не может быть пустым.' })
  @IsEmail({}, { message: 'Введите корректный адрес электронной почты.' })
  email: string
}
