import { Table } from "../../infra/decorators/Table.js";

@Table("tenants")
export class Tenant {
    public id?: number;
    public name!: string;
    public domain?: string;
    public created_at?: Date;
    public updated_at?: Date;
}
