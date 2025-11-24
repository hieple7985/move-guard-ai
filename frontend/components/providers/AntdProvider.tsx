"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import ConfigProvider from "antd/es/config-provider";
import { theme } from "antd";
import { ReactNode } from "react";
import { WalletProvider } from "./WalletProvider";

export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: "#6366f1",
            colorBgBase: "#0f172a",
            colorBgContainer: "#1e293b",
            colorBorder: "#334155",
            colorText: "#f1f5f9",
            colorTextSecondary: "#94a3b8",
            borderRadius: 8,
            fontSize: 14,
          },
          components: {
            Layout: {
              headerBg: "#1e293b",
            },
            Menu: {
              darkItemBg: "#1e293b",
              darkItemSelectedBg: "#6366f1",
            },
          },
        }}
      >
        <WalletProvider>
          {children}
        </WalletProvider>
      </ConfigProvider>
    </AntdRegistry>
  );
}
