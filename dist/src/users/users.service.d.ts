import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        name: string | null;
        password: string;
        telephone: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: string;
        id: number;
        tenantId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        email: string;
        name: string | null;
        password: string;
        telephone: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: string;
        id: number;
        tenantId: number;
    }[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        name: string | null;
        password: string;
        telephone: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: string;
        id: number;
        tenantId: number;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateUserDto: UpdateUserDto): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        name: string | null;
        password: string;
        telephone: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: string;
        id: number;
        tenantId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        name: string | null;
        password: string;
        telephone: string | null;
        createdAt: Date;
        updatedAt: Date;
        role: string;
        id: number;
        tenantId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
