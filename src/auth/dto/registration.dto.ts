import { Role } from 'src/roles/const/constants';

export class RegistrationDto {
  id: number;

  name: string;

  email: string;

  phone: string;

  password: string;

  roles: Role[];
}
