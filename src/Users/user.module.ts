import { TypeOrmModule } from "@nestjs/typeorm";
import { UserService } from "./user.service";
import { User } from "entities/user.entity";
import { Module } from "@nestjs/common";
import { UserControler } from "./user.controller";



@Module({
  imports: [TypeOrmModule.forFeature([User])], // <-- REQUIRED for repo injection
  providers: [UserService],
  controllers: [UserControler],
  exports: [UserService], // export if other modules need it (e.g., AuthModule)
})
export class UserModule {}