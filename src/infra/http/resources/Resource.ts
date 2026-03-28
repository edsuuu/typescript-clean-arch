export abstract class Resource {
    protected abstract format(
        data: Record<string, unknown>,
    ): Record<string, unknown>;

    public collection(
        data: Record<string, unknown>[],
    ): Record<string, unknown>[] {
        return data.map((item) => this.format(item));
    }

    public item(data: Record<string, unknown>): Record<string, unknown> {
        return this.format(data);
    }
}
