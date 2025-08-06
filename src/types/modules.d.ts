declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "*.css" {
  const css: string;
  export default css;
}

declare module "*.png" {
  const value: string;
  export default value;
}

declare module "*.jpg" {
  const value: string;
  export default value;
}

declare module "*.jpeg" {
  const value: string;
  export default value;
}

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.webp" {
  const value: string;
  export default value;
}

declare module "*.svg?react" {
  import { FC, SVGProps } from "react";
  const content: FC<SVGProps<SVGElement>>;
  export default content;
}

declare module "react-router-dom" {
  export const BrowserRouter: any;
  export const Route: any;
  export const Routes: any;
}

declare module "vite" {
  export const defineConfig: any;
}

declare module "@vitejs/plugin-react" {
  const plugin: any;
  export default plugin;
}

declare module "vite-plugin-svgr" {
  const plugin: any;
  export default plugin;
}