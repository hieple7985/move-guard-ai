"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "antd/es/card";
import Button from "antd/es/button";
import Upload from "antd/es/upload";
import Input from "antd/es/input";
import Divider from "antd/es/divider";
import Typography from "antd/es/typography";
import Space from "antd/es/space";
import List from "antd/es/list";
import { UploadOutlined, FileTextOutlined, ScanOutlined, ClockCircleOutlined } from "@ant-design/icons";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

export default function ScanPage() {
  const router = useRouter();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [code, setCode] = useState("");
  const [contractName, setContractName] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const uploadProps: UploadProps = {
    accept: ".move",
    maxCount: 1,
    fileList,
    beforeUpload: (file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target?.result as string);
      };
      reader.readAsText(file);
      setFileList([file as any]);
      return false;
    },
    onRemove: () => {
      setFileList([]);
      setCode("");
    },
  };

  const handleScan = async () => {
    if (!code) return;
    
    setIsScanning(true);
    
    // Simulate scanning
    setTimeout(() => {
      setIsScanning(false);
      router.push("/results/demo");
    }, 3000);
  };

  return (
    <div style={{ minHeight: "100vh", padding: "48px 24px", background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <Title level={1}>Scan Smart Contract</Title>
          <Paragraph style={{ fontSize: 16, color: "#94a3b8" }}>
            Upload your Move contract or paste the code to get instant security analysis
          </Paragraph>
        </div>

        <Card style={{ marginBottom: 48 }}>
          {/* File Upload */}
          <div style={{ marginBottom: 32 }}>
            <Text strong style={{ display: "block", marginBottom: 8 }}>Upload Contract File</Text>
            <Upload.Dragger {...uploadProps}>
              <p className="ant-upload-drag-icon">
                <UploadOutlined style={{ fontSize: 48, color: "#6366f1" }} />
              </p>
              <p className="ant-upload-text" style={{ fontSize: 16 }}>
                Click or drag .move file to this area
              </p>
              <p className="ant-upload-hint" style={{ color: "#94a3b8" }}>
                Support for a single Move smart contract file
              </p>
            </Upload.Dragger>
          </div>

          <Divider>OR</Divider>

          {/* Code Paste */}
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ display: "block", marginBottom: 8 }}>Paste Contract Code</Text>
            <TextArea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="module my_contract::token {\n    use std::signer;\n    ...\n}"
              rows={12}
              style={{ fontFamily: "monospace" }}
            />
          </div>

          {/* Contract Name */}
          <div style={{ marginBottom: 32 }}>
            <Text strong style={{ display: "block", marginBottom: 8 }}>
              Contract Name <Text type="secondary">(optional)</Text>
            </Text>
            <Input
              value={contractName}
              onChange={(e) => setContractName(e.target.value)}
              placeholder="e.g., TokenSwap"
              size="large"
            />
          </div>

          {/* Scan Button */}
          <Button
            type="primary"
            size="large"
            block
            icon={<ScanOutlined />}
            onClick={handleScan}
            disabled={!code || isScanning}
            loading={isScanning}
            style={{ height: 48, fontSize: 16 }}
          >
            {isScanning ? "Scanning..." : "Scan Contract"}
          </Button>
        </Card>

        {/* Recent Scans */}
        <div>
          <Title level={2} style={{ marginBottom: 16 }}>Recent Scans</Title>
          <List
            dataSource={[
              { name: "TokenSwap.move", score: 85, issues: 2, time: "2h ago" },
              { name: "NFTMarket.move", score: 92, issues: 1, time: "1d ago" },
              { name: "Governance.move", score: 78, issues: 3, time: "3d ago" },
            ]}
            renderItem={(item) => <RecentScanCard {...item} />}
          />
        </div>
      </div>
    </div>
  );
}

function RecentScanCard({ name, score, issues, time }: { name: string; score: number; issues: number; time: string }) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "#10b981";
    if (score >= 80) return "#22c55e";
    if (score >= 70) return "#eab308";
    return "#ea580c";
  };

  return (
    <List.Item style={{ cursor: "pointer" }}>
      <Card hoverable style={{ width: "100%" }}>
        <Space style={{ width: "100%", justifyContent: "space-between" }}>
          <Space>
            <FileTextOutlined style={{ fontSize: 20, color: "#94a3b8" }} />
            <Text strong>{name}</Text>
          </Space>
          <Space size="large">
            <Text strong style={{ color: getScoreColor(score) }}>
              Score: {score}
            </Text>
            <Text type="secondary">
              {issues} {issues === 1 ? "issue" : "issues"}
            </Text>
            <Space size={4}>
              <ClockCircleOutlined style={{ color: "#94a3b8" }} />
              <Text type="secondary">{time}</Text>
            </Space>
          </Space>
        </Space>
      </Card>
    </List.Item>
  );
}
