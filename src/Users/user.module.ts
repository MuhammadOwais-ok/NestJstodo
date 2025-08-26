import { TypeOrmModule } from "@nestjs/typeorm";
import { UserService } from "./user.service";
import { User } from "entities/user.entity";
import { Module } from "@nestjs/common";
import { UserControler } from "./user.controller";
import { JwtModule } from "@nestjs/jwt";



@Module({
  imports: [
    TypeOrmModule.forFeature([User]), 
    JwtModule.register({
      secret: 'yourSecretKey',        // put env variable in real apps
      signOptions: { expiresIn: '1h' }
    }),
  ],
  providers: [UserService],
  controllers: [UserControler],
  exports: [UserService],   // optional, if other modules need it
})
export class UserModule {}