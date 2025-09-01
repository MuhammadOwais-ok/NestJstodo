
import { ConflictException, HttpException, HttpStatus, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import { User } from "entities/user.entity";
import { LoginDto } from "src/auth/dto/login.dto";
import { SignUpdto } from "src/auth/dto/signup.dto";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt'
import { JwtService } from "@nestjs/jwt";
import { v4 as uuidv4 } from 'uuid';
import { ConfigService } from "@nestjs/config";




@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) { }


  async createUser({ email, password, ...rest }: SignUpdto) {
    try {

      const alreadyExists = await this.userRepo.findOne({
        where: { email: email.trim().toLowerCase() },
      });
      if (alreadyExists) {
        throw new ConflictException('User already exists');
      }

      const hash = await bcrypt.hash(password, 10);

      const newUser = this.userRepo.create({
        ...rest,
        email,
        password: hash,
      });
      const saved = await this.userRepo.save(newUser);

      const payload = { sub: saved.id, email: saved.email }

      const token = this.jwtService.sign(payload, { secret: this.configService.get('JWT_SECRETKEY') })


      const { password: _, ...safe } = saved;
      return {
        message: 'User created successfully',
        user: safe,
        token
      };
    } catch (error) {
      throw new InternalServerErrorException('Internal Server Error');
    }
  }


  async loginUser({ email, password }: LoginDto) {
    try {

      
      const user = await this.userRepo.findOne({
        where: { email: email.toLowerCase() }
      });
 

 
      if (!user) throw new NotFoundException("invalid email or password")

      const ok = await bcrypt.compare(password, user.password);

 
      if (!ok) throw new UnauthorizedException('Invalid email or password');

      const { password: _, ...safe } = user;


      const payload = { id: user.id, email: user.email }
      const token = this.jwtService.sign(payload, { secret: this.configService.get('JWT_SECRETKEY') })
      return {
        message: 'Logged in successfully',
        user: safe,
        token
      };
    } catch (error) {
      throw new InternalServerErrorException("Internal Sever Error")
    }
  }



  async forgetPassword({ email }: LoginDto) {


    try {
      const user = await this.userRepo.findOne({ where: { email } })
      if (!user) {
        throw new HttpException("User Not Found", HttpStatus.NOT_FOUND)

      }
      const resetToken = uuidv4()
      const expiry = new Date(Date.now() + 15 * 60 * 1000)

      user.reset_token = resetToken;
      return {
        message: "Password rest successfully",
        expiry
      }




    } catch (error) {

      throw new InternalServerErrorException('internal server error');

    }
  }





}






