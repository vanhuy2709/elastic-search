import {
  JsonController,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpCode,
  QueryParam,
} from "routing-controllers";
import { Inject } from "typedi";
import { UserService } from "@services/user.service";
import { User } from "@entities/User";

@JsonController("/users")
export class UserController {
  constructor(
    @Inject(() => UserService) private readonly userService: UserService
  ) {}

  @Get()
  async getAll() {
    return await this.userService.getAll();
  }

  @Get("/search")
  async search(@QueryParam("q") q: string) {
    return this.userService.search(q);
  }

  @Get("/:id")
  async getOne(@Param("id") id: number) {
    return await this.userService.getById(id);
  }

  @Post()
  @HttpCode(201)
  async create(@Body() userData: Partial<User>) {
    return await this.userService.create(userData);
  }

  @Put("/:id")
  async update(@Param("id") id: number, @Body() userData: Partial<User>) {
    return this.userService.update(id, userData);
  }

  @Delete("/:id")
  @HttpCode(204)
  async remove(@Param("id") id: number) {
    return await this.userService.remove(id);
  }
}
