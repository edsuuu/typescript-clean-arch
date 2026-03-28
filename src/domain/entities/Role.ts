import { Table } from "../../infra/decorators/Table.js";

@Table("roles")
export class Role {
    public id?: number;
    public name!: string;
    public guard_name: string = "web";
}
