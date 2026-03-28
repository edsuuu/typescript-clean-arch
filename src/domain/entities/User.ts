import { Table } from "../../infra/decorators/Table.js";

@Table("users")
export class User {
    public id?: number;
    public tenant_id!: number;
    public name!: string;
    public email!: string;
    public password!: string;
    public created_at?: Date;
    public updated_at?: Date;
}
