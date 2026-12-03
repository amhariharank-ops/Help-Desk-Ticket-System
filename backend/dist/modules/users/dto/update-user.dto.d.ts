import { Role } from '../../../common/enums/role.enum';
export declare class UpdateUserDto {
    name?: string;
    role?: Role;
    phone?: string;
    isActive?: boolean;
}
