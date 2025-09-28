import { Service } from "typedi";
import { Repository } from "typeorm";
import { AppDataSource } from "@config/data-source";
import { User } from "@entities/User";

@Service()
export class UserRepository {
  private repo: Repository<User>;

  constructor() {
    this.repo = AppDataSource.getRepository(User);
  }

  async findAll(): Promise<User[]> {
    return await this.repo.find();
  }

  async findById(id: number): Promise<User | null> {
    return await this.repo.findOneBy({ id });
  }

  async createUser(user: Partial<User>): Promise<User> {
    const newUser = this.repo.create(user);
    return await this.repo.save(newUser);
  }

  async updateUser(id: number, data: Partial<User>): Promise<User | null> {
    await this.repo.update(id, data);
    return await this.findById(id);
  }

  async deleteUser(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
