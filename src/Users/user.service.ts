
import { ConflictException, HttpException, HttpStatus, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { error } from "console";
import { User } from "entities/user.entity";
import { LoginDto } from "src/auth/dto/login.dto";
import { SignUpdto } from "src/auth/dto/signup.dto";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt'




@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}


  async createUser({ email, password, ...rest }: SignUpdto) {
    try {
      const normalizedEmail = email.trim().toLowerCase();

      
      const alreadyExists = await this.userRepo.exists({
        where: { email: normalizedEmail },
      });
      if (alreadyExists) {
        throw new ConflictException('User already exists');
      }

      const hash = await bcrypt.hash(password, 10);

      const newUser = this.userRepo.create({
        ...rest,
        email: normalizedEmail,
        password: hash,
      });
      const saved = await this.userRepo.save(newUser);

      
      const { password: _, ...safe } = saved;
      return {
        message: 'User created successfully',
        user: safe,
      };
    } catch (err) {
   
      if (err instanceof ConflictException) throw err;
      throw new InternalServerErrorException('Could not create user');
    }
  }

 
  async loginUser({ email, password }: LoginDto) {
    try {
      const normalizedEmail = email.trim().toLowerCase();

     
      const user = await this.userRepo
        .createQueryBuilder('user')
        .addSelect('user.password') 
        .where('user.email = :email', { email: normalizedEmail })
        .getOne();
        
     
      if (!user) throw new UnauthorizedException('Invalid email or password');

      const ok = await bcrypt.compare(password, user.password);
      if (!ok) throw new UnauthorizedException('Invalid email or password');

      const { password: _, ...safe } = user;
      return {
        message: 'Logged in successfully',
        user: safe,
      };
    } catch (err) {
      if (err instanceof UnauthorizedException) throw err;
      throw new InternalServerErrorException('Could not logedIn');
    }
  }
}



