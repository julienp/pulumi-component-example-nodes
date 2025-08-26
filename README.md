# Node.js Component Provider with runtime options

The component provider sets options in `PulumiPlugin.yaml`:

```
runtime:
  name: nodejs
  options:
    nodeargs: "--import tsx"
    typescript: false
```

```
pulumi install -C provider
cd program
pulumi install
pulumi package add ../provider
pulumi up
```
