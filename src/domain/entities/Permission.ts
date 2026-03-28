import { Table } from "../../infra/decorators/Table.js";

@Table("permissions")
export class Permission {
    public id?: number;
    public name!: string;
    public guard_name: string = "web";
}
