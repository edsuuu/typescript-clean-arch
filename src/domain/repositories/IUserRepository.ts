export interface IUserRepository {
    findAll(): Promise<Record<string, unknown>[]>;
    create(data: Record<string, unknown>): Promise<number>;
}
