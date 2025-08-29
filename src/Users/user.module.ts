import { TypeOrmModule } from "@nestjs/typeorm";
import { UserService } from "./user.service";
import { User } from "entities/user.entity";
import { Module } from "@nestjs/common";
import { UserControler } from "./user.controller";
import { JwtModule } from "@nestjs/jwt";
import { JwtStrategy } from "src/auth/jwt.strategy";



@Module({
  imports: [
    TypeOrmModule.forFeature([User]), 
    JwtModule.register({
      secret: 'JWT_SECRETKEY ',        // put env variable in real apps
      signOptions: { expiresIn: '1h' }
    }),
  ],
  providers: [UserService,JwtStrategy],
  controllers: [UserControler],
  exports: [UserService,JwtModule],   // optional, if other modules need it
})
export class UserModule {} 