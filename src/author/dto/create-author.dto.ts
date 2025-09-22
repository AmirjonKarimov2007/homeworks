import { IsEmpty, IsNotEmpty, IsPhoneNumber, IsString } from "class-validator";

export class CreateAuthorDto {
    @IsString()
    @IsNotEmpty()
    fullname: string;

    @IsPhoneNumber('UZ')
    @IsNotEmpty()
    phoneNumber: string
}
