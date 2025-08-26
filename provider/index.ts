import * as pulumi from "@pulumi/pulumi";

interface MyComponentArgs {
    aNumber: number;
}

export class MyComponent extends pulumi.ComponentResource {
    aNumberOutput: pulumi.Output<number>;

    constructor(name: string, args: MyComponentArgs, opts?: pulumi.ComponentResourceOptions) {
        super("nodejs-component-provider:index:MyComponent", name, args, opts);
        this.aNumberOutput = pulumi.output(args.aNumber * 2);
        this.registerOutputs({
            aNumberOutput: this.aNumberOutput,
        });
    }
}
