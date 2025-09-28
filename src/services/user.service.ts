import { esClient } from "@config/elastic";
import { User } from "@entities/User";
import { UserRepository } from "@repositories/user.repository";
import { Service } from "typedi";

const INDEX = "users";

@Service()
export class UserService {
  constructor(private readonly userRepo: UserRepository) {}

  async getAll() {
    return await this.userRepo.findAll();
  }

  async getById(id: number) {
    return await this.userRepo.findById(id);
  }

  async create(data: Partial<User>) {
    const saved = await this.userRepo.createUser(data);

    await esClient.index({
      index: INDEX,
      id: saved.id.toString(),
      document: saved,
    });

    return saved;
  }

  async update(id: number, data: Partial<User>) {
    const updated = await this.userRepo.updateUser(id, data);

    if (updated) {
      await esClient.update({
        index: INDEX,
        id: updated.id.toString(),
        doc: updated,
      });
    }

    return updated;
  }

  async remove(id: number) {
    await this.userRepo.deleteUser(id);
    await esClient
      .delete({
        index: INDEX,
        id: id.toString(),
      })
      .catch(() => {});
    return true;
  }

  async search(query: string) {
    const result = await esClient.search({
      index: INDEX,
      query: {
        multi_match: {
          query,
          fields: ["name", "email"],
        },
      },
    });

    return result.hits.hits.map((hit: any) => hit._source);
  }
}
