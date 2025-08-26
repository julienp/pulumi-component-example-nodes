import * as pulumi from "@pulumi/pulumi";
import * as nodejsComponentProvider from "@pulumi/nodejs-component-provider";

const z = new nodejsComponentProvider.MyComponent("hello", {
    aNumber: 123
})

export const o = z.aNumberOutput;
