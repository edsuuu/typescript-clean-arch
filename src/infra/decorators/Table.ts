import "reflect-metadata";

export function Table(name: string) {
    return function (constructor: new (...args: unknown[]) => unknown) {
        Reflect.defineMetadata("table_name", name, constructor);
    };
}
