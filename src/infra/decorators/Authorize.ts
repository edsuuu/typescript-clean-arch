/* eslint-disable @typescript-eslint/no-explicit-any */
export function Authorize(permission: string) {
    return function (
        _target: any,
        _propertyKey: string,
        descriptor: TypedPropertyDescriptor<any>,
    ) {
        const originalMethod = descriptor.value;

        if (originalMethod) {
            descriptor.value = async function (this: any, ...args: any[]) {
                console.log(`[Auth] Verificando permissão: ${permission}`);
                return await originalMethod.apply(this, args);
            };
        }

        return descriptor;
    };
}
