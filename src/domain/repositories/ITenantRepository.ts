export interface ITenantRepository {
    findAll(): Promise<Record<string, unknown>[]>;
    create(data: Record<string, unknown>): Promise<number>;
}
