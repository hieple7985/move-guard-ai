"use client";

import Link from "next/link";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import Layout from "antd/es/layout";
import Menu from "antd/es/menu";
import Button from "antd/es/button";
import Space from "antd/es/space";
import Dropdown from "antd/es/dropdown";
import Modal from "antd/es/modal";
import Drawer from "antd/es/drawer";
import Typography from "antd/es/typography";
import { useState } from "react";
import { 
  SafetyOutlined, 
  ScanOutlined, 
  DashboardOutlined, 
  FileTextOutlined, 
  WalletOutlined,
  DisconnectOutlined,
  CopyOutlined,
  UserOutlined,
  MenuOutlined,
} from "@ant-design/icons";

const { Header: AntHeader } = Layout;
const { Text } = Typography;

export function Header() {
  const { connect, disconnect, account, wallets, connected } = useWallet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const menuItems = [
    {
      key: "scan",
      icon: <ScanOutlined />,
      label: <Link href="/scan" onClick={() => setIsDrawerOpen(false)}>Scan</Link>,
    },
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: <Link href="/dashboard" onClick={() => setIsDrawerOpen(false)}>Dashboard</Link>,
    },
    {
      key: "docs",
      icon: <FileTextOutlined />,
      label: <Link href="/docs" onClick={() => setIsDrawerOpen(false)}>Docs</Link>,
    },
  ];

  const handleConnect = (walletName: string) => {
    const wallet = wallets?.find((w) => w.name === walletName);
    if (wallet) {
      connect(wallet.name);
      setIsModalOpen(false);
    }
  };

  const handleDisconnect = () => {
    disconnect();
  };

  const copyAddress = () => {
    if (account?.address) {
      navigator.clipboard.writeText(account.address);
    }
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const walletMenuItems = [
    {
      key: "address",
      icon: <UserOutlined />,
      label: (
        <Space>
          <Text>{account?.address ? truncateAddress(account.address) : ""}</Text>
        </Space>
      ),
      onClick: copyAddress,
    },
    {
      key: "copy",
      icon: <CopyOutlined />,
      label: "Copy Address",
      onClick: copyAddress,
    },
    {
      type: "divider" as const,
    },
    {
      key: "disconnect",
      icon: <DisconnectOutlined />,
      label: "Disconnect",
      danger: true,
      onClick: handleDisconnect,
    },
  ];

  return (
    <>
      <AntHeader
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          borderBottom: "1px solid #334155",
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SafetyOutlined style={{ fontSize: 24, color: "#6366f1" }} />
          <span style={{ fontSize: 18, fontWeight: 600, color: "#f1f5f9" }}>
            MoveGuard AI
          </span>
        </Link>

        {/* Desktop Menu */}
        <Menu
          mode="horizontal"
          items={menuItems}
          style={{
            flex: 1,
            minWidth: 0,
            marginLeft: 48,
            background: "transparent",
            border: "none",
            display: "none",
          }}
          className="desktop-menu"
        />

        <Space>
          {/* Desktop Wallet Button */}
          <div className="desktop-wallet">
            {connected && account ? (
              <Dropdown menu={{ items: walletMenuItems }} placement="bottomRight">
                <Button type="primary" icon={<WalletOutlined />}>
                  {truncateAddress(account.address)}
                </Button>
              </Dropdown>
            ) : (
              <Button 
                type="primary" 
                icon={<WalletOutlined />}
                onClick={() => setIsModalOpen(true)}
              >
                Connect Wallet
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            type="text"
            icon={<MenuOutlined style={{ fontSize: 20 }} />}
            onClick={() => setIsDrawerOpen(true)}
            className="mobile-menu-button"
            style={{ display: "none" }}
          />
        </Space>
      </AntHeader>

      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setIsDrawerOpen(false)}
        open={isDrawerOpen}
      >
        <Menu
          mode="vertical"
          items={menuItems}
          style={{ border: "none", marginBottom: 24 }}
        />
        
        <div style={{ padding: "0 16px" }}>
          {connected && account ? (
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button 
                block 
                icon={<UserOutlined />}
                onClick={copyAddress}
              >
                {truncateAddress(account.address)}
              </Button>
              <Button 
                block 
                icon={<CopyOutlined />}
                onClick={copyAddress}
              >
                Copy Address
              </Button>
              <Button 
                block 
                danger
                icon={<DisconnectOutlined />}
                onClick={() => {
                  handleDisconnect();
                  setIsDrawerOpen(false);
                }}
              >
                Disconnect
              </Button>
            </Space>
          ) : (
            <Button 
              block
              type="primary" 
              icon={<WalletOutlined />}
              onClick={() => {
                setIsModalOpen(true);
                setIsDrawerOpen(false);
              }}
            >
              Connect Wallet
            </Button>
          )}
        </div>
      </Drawer>

      {/* Add responsive styles */}
      <style jsx global>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .desktop-wallet {
            display: block !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
        }
        
        @media (max-width: 767px) {
          .desktop-menu {
            display: none !important;
          }
          .desktop-wallet {
            display: none !important;
          }
          .mobile-menu-button {
            display: inline-flex !important;
          }
        }
      `}</style>

      {/* Wallet Selection Modal */}
      <Modal
        title="Connect Wallet"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          {wallets?.map((wallet) => (
            <Button
              key={wallet.name}
              block
              size="large"
              onClick={() => handleConnect(wallet.name)}
              style={{ 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "flex-start",
                height: 56,
              }}
            >
              {wallet.icon && (
                <img 
                  src={wallet.icon} 
                  alt={wallet.name} 
                  style={{ width: 24, height: 24, marginRight: 12 }} 
                />
              )}
              <span>{wallet.name}</span>
            </Button>
          ))}
          {(!wallets || wallets.length === 0) && (
            <Text type="secondary">
              No wallets detected. Please install Petra, Martian, or Pontem wallet extension.
            </Text>
          )}
        </Space>
      </Modal>
    </>
  );
}
