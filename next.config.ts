import path from "path";

/** @type {import('next').NextConfig} */
interface WebpackConfig {
  resolve: {
    alias: {
      [key: string]: string;
    };
  };
}

interface NextConfig {
  output: "standalone" | "server" | "export";
  swcMinify: boolean;
  webpack: (config: WebpackConfig) => WebpackConfig;
  images: {
    domains: string[];
  };
}

const nextConfig: NextConfig = {
  output: "standalone",
  swcMinify: true,
  webpack: (config: WebpackConfig): WebpackConfig => {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    config.resolve.alias["@/templates"] = path.resolve(
      __dirname,
      "src/templates"
    );
    return config;
  },
  images: {
    domains: ["misan-cms.storage.iran.liara.space"],
  },
};

module.exports = nextConfig;
