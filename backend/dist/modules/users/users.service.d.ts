import { Model } from 'mongoose';
import { UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '../../common/enums/role.enum';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: Model<UserDocument>);
    create(createUserDto: CreateUserDto): Promise<UserDocument>;
    findAll(role?: Role): Promise<UserDocument[]>;
    findById(id: string): Promise<UserDocument>;
    findByEmailWithPassword(email: string): Promise<UserDocument | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<UserDocument>;
    updatePassword(id: string, newPlainPassword: string): Promise<void>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
