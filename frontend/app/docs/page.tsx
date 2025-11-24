"use client";

import { useState } from "react";
import Row from "antd/es/row";
import Col from "antd/es/col";
import Card from "antd/es/card";
import Typography from "antd/es/typography";
import Menu from "antd/es/menu";
import Anchor from "antd/es/anchor";
import Divider from "antd/es/divider";
import Alert from "antd/es/alert";
import Steps from "antd/es/steps";
import Collapse from "antd/es/collapse";
import Tag from "antd/es/tag";
import Space from "antd/es/space";
import {
  BookOutlined,
  RocketOutlined,
  ApiOutlined,
  SafetyOutlined,
  CodeOutlined,
  QuestionCircleOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const { Title, Paragraph, Text, Link } = Typography;

export default function DocsPage() {
  const [selectedSection, setSelectedSection] = useState("getting-started");

  const menuItems = [
    {
      key: "getting-started",
      icon: <RocketOutlined />,
      label: "Getting Started",
    },
    {
      key: "how-it-works",
      icon: <ThunderboltOutlined />,
      label: "How It Works",
    },
    {
      key: "api",
      icon: <ApiOutlined />,
      label: "API Reference",
    },
    {
      key: "vulnerabilities",
      icon: <SafetyOutlined />,
      label: "Vulnerability Types",
    },
    {
      key: "examples",
      icon: <CodeOutlined />,
      label: "Code Examples",
    },
    {
      key: "faq",
      icon: <QuestionCircleOutlined />,
      label: "FAQ",
    },
  ];

  const renderContent = () => {
    switch (selectedSection) {
      case "getting-started":
        return <GettingStarted />;
      case "how-it-works":
        return <HowItWorks />;
      case "api":
        return <APIReference />;
      case "vulnerabilities":
        return <VulnerabilityTypes />;
      case "examples":
        return <CodeExamples />;
      case "faq":
        return <FAQ />;
      default:
        return <GettingStarted />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", padding: "48px 24px", background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 32 }}>
          <Title level={1}>
            <BookOutlined style={{ marginRight: 12, color: "#6366f1" }} />
            Documentation
          </Title>
          <Paragraph style={{ fontSize: 16, color: "#94a3b8" }}>
            Learn how to use MoveGuard AI to secure your Aptos Move smart contracts
          </Paragraph>
        </div>

        <Row gutter={[24, 24]}>
          {/* Sidebar Menu */}
          <Col xs={24} lg={6}>
            <Card style={{ position: "sticky", top: 24 }}>
              <Menu
                mode="inline"
                selectedKeys={[selectedSection]}
                items={menuItems}
                onClick={({ key }) => setSelectedSection(key)}
                style={{ border: "none" }}
              />
            </Card>
          </Col>

          {/* Content */}
          <Col xs={24} lg={18}>
            <Card>{renderContent()}</Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

function GettingStarted() {
  return (
    <div>
      <Title level={2}>Getting Started</Title>
      <Paragraph>
        MoveGuard AI is an AI-powered security scanner for Aptos Move smart contracts. Get started in minutes.
      </Paragraph>

      <Alert
        message="Quick Start"
        description="You can start scanning contracts immediately without any setup or registration."
        type="info"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Title level={3}>Quick Start Guide</Title>
      <Steps
        direction="vertical"
        current={-1}
        items={[
          {
            title: "Upload Your Contract",
            description: "Go to the Scan page and upload your .move file or paste your contract code.",
            icon: <RocketOutlined />,
          },
          {
            title: "Start Scanning",
            description: "Click 'Scan Contract' and wait ~30 seconds for AI analysis.",
            icon: <ThunderboltOutlined />,
          },
          {
            title: "Review Results",
            description: "Get detailed vulnerability reports with severity levels and fix suggestions.",
            icon: <SafetyOutlined />,
          },
          {
            title: "Mint Attestation NFT",
            description: "Optional: Mint an on-chain attestation NFT to prove your contract's security.",
            icon: <ApiOutlined />,
          },
        ]}
      />

      <Divider />

      <Title level={3}>What Gets Scanned?</Title>
      <Paragraph>
        MoveGuard AI analyzes your Move smart contracts for:
      </Paragraph>
      <ul>
        <li><Text strong>Access Control Issues</Text> - Missing signer checks, unauthorized access</li>
        <li><Text strong>Arithmetic Vulnerabilities</Text> - Integer overflow/underflow, division by zero</li>
        <li><Text strong>Resource Safety</Text> - Improper resource handling, memory leaks</li>
        <li><Text strong>Logic Errors</Text> - Incorrect state transitions, race conditions</li>
        <li><Text strong>Best Practices</Text> - Code quality, gas optimization, security patterns</li>
      </ul>
    </div>
  );
}

function HowItWorks() {
  return (
    <div>
      <Title level={2}>How It Works</Title>
      <Paragraph>
        MoveGuard AI combines GPT-4 intelligence with Move-specific security patterns to provide comprehensive analysis.
      </Paragraph>

      <Title level={3}>Analysis Pipeline</Title>
      <Steps
        direction="vertical"
        current={-1}
        items={[
          {
            title: "Code Parsing",
            description: "Your Move contract is parsed and analyzed for syntax and structure.",
          },
          {
            title: "Pattern Matching",
            description: "Rule-based engine checks for known vulnerability patterns.",
          },
          {
            title: "AI Analysis",
            description: "GPT-4 performs deep semantic analysis and context understanding.",
          },
          {
            title: "Severity Scoring",
            description: "Issues are classified by severity: Critical, High, Medium, Low.",
          },
          {
            title: "Fix Generation",
            description: "AI generates automated fix suggestions with explanations.",
          },
        ]}
      />

      <Divider />

      <Title level={3}>Security Score Calculation</Title>
      <Paragraph>
        Your contract receives a score from 0-100 based on:
      </Paragraph>
      <Space direction="vertical" style={{ width: "100%" }}>
        <Tag color="red">Critical Issues: -25 points each</Tag>
        <Tag color="orange">High Issues: -10 points each</Tag>
        <Tag color="gold">Medium Issues: -5 points each</Tag>
        <Tag color="green">Low Issues: -2 points each</Tag>
      </Space>
    </div>
  );
}

function APIReference() {
  return (
    <div>
      <Title level={2}>API Reference</Title>
      <Paragraph>
        Integrate MoveGuard AI into your development workflow with our REST API.
      </Paragraph>

      <Alert
        message="API Coming Soon"
        description="Public API endpoints will be available in the next release. Stay tuned!"
        type="warning"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Title level={3}>Scan Contract</Title>
      <Card style={{ background: "#0f172a", marginBottom: 16 }}>
        <Text code style={{ color: "#22c55e" }}>POST /api/scan</Text>
      </Card>
      <Paragraph>
        Submit a Move contract for security analysis.
      </Paragraph>

      <Title level={4}>Request Body</Title>
      <Card style={{ background: "#0f172a" }}>
        <pre style={{ color: "#94a3b8", margin: 0 }}>
{`{
  "code": "module my_contract::token { ... }",
  "name": "TokenSwap",
  "options": {
    "severity": "all",
    "includeFixSuggestions": true
  }
}`}
        </pre>
      </Card>

      <Divider />

      <Title level={3}>Get Results</Title>
      <Card style={{ background: "#0f172a", marginBottom: 16 }}>
        <Text code style={{ color: "#22c55e" }}>GET /api/results/:id</Text>
      </Card>
      <Paragraph>
        Retrieve scan results by ID.
      </Paragraph>
    </div>
  );
}

function VulnerabilityTypes() {
  const vulnerabilities = [
    {
      key: "1",
      label: "Access Control",
      children: (
        <div>
          <Paragraph>
            <Text strong>Description:</Text> Missing or incorrect access control checks that allow unauthorized users to execute privileged functions.
          </Paragraph>
          <Paragraph>
            <Text strong>Example:</Text> Public function without signer verification.
          </Paragraph>
          <Card style={{ background: "#0f172a" }}>
            <pre style={{ color: "#dc2626", margin: 0 }}>
{`// Vulnerable
public fun withdraw(amount: u64) {
  // Missing signer check!
}`}
            </pre>
          </Card>
        </div>
      ),
    },
    {
      key: "2",
      label: "Integer Overflow/Underflow",
      children: (
        <div>
          <Paragraph>
            <Text strong>Description:</Text> Arithmetic operations that can overflow or underflow without proper checks.
          </Paragraph>
          <Card style={{ background: "#0f172a" }}>
            <pre style={{ color: "#dc2626", margin: 0 }}>
{`// Vulnerable
total = total + amount; // No overflow check`}
            </pre>
          </Card>
        </div>
      ),
    },
    {
      key: "3",
      label: "Resource Safety",
      children: (
        <div>
          <Paragraph>
            <Text strong>Description:</Text> Improper handling of Move resources leading to loss or duplication.
          </Paragraph>
          <Card style={{ background: "#0f172a" }}>
            <pre style={{ color: "#dc2626", margin: 0 }}>
{`// Vulnerable
let resource = move_from<T>(addr);
// Resource not stored or destroyed!`}
            </pre>
          </Card>
        </div>
      ),
    },
    {
      key: "4",
      label: "Reentrancy",
      children: (
        <div>
          <Paragraph>
            <Text strong>Description:</Text> Functions that can be called recursively before state updates complete.
          </Paragraph>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Vulnerability Types</Title>
      <Paragraph>
        MoveGuard AI detects the following vulnerability categories:
      </Paragraph>

      <Collapse items={vulnerabilities} defaultActiveKey={["1"]} />
    </div>
  );
}

function CodeExamples() {
  return (
    <div>
      <Title level={2}>Code Examples</Title>
      <Paragraph>
        Learn from real-world examples of vulnerable and secure code.
      </Paragraph>

      <Title level={3}>Example 1: Access Control</Title>
      <Row gutter={16}>
        <Col span={12}>
          <Card title="❌ Vulnerable" style={{ background: "#1e293b" }}>
            <pre style={{ color: "#dc2626", margin: 0, fontSize: 12 }}>
{`public fun withdraw(amount: u64) {
  let balance = borrow_global_mut<Balance>(@owner);
  balance.value = balance.value - amount;
}`}
            </pre>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="✅ Secure" style={{ background: "#1e293b" }}>
            <pre style={{ color: "#22c55e", margin: 0, fontSize: 12 }}>
{`public fun withdraw(
  account: &signer,
  amount: u64
) {
  let addr = signer::address_of(account);
  assert!(addr == @owner, E_NOT_AUTHORIZED);
  let balance = borrow_global_mut<Balance>(@owner);
  balance.value = balance.value - amount;
}`}
            </pre>
          </Card>
        </Col>
      </Row>

      <Divider />

      <Title level={3}>Example 2: Integer Overflow</Title>
      <Row gutter={16}>
        <Col span={12}>
          <Card title="❌ Vulnerable" style={{ background: "#1e293b" }}>
            <pre style={{ color: "#dc2626", margin: 0, fontSize: 12 }}>
{`public fun add_balance(amount: u64) {
  total = total + amount;
}`}
            </pre>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="✅ Secure" style={{ background: "#1e293b" }}>
            <pre style={{ color: "#22c55e", margin: 0, fontSize: 12 }}>
{`public fun add_balance(amount: u64) {
  total = total + amount;
  assert!(total >= amount, E_OVERFLOW);
}`}
            </pre>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

function FAQ() {
  const faqItems = [
    {
      key: "1",
      label: "Is MoveGuard AI free to use?",
      children: <Paragraph>Yes! Basic scanning is completely free. Premium features like API access and priority support will be available in the future.</Paragraph>,
    },
    {
      key: "2",
      label: "How accurate is the AI analysis?",
      children: <Paragraph>MoveGuard AI combines GPT-4 with rule-based patterns for high accuracy. However, always review results and conduct manual audits for production contracts.</Paragraph>,
    },
    {
      key: "3",
      label: "What is an Attestation NFT?",
      children: <Paragraph>An on-chain NFT that proves your contract passed security analysis. It includes the scan date, score, and vulnerability count.</Paragraph>,
    },
    {
      key: "4",
      label: "Can I scan private contracts?",
      children: <Paragraph>Yes! Your code is processed securely and not stored permanently. We recommend reviewing our privacy policy.</Paragraph>,
    },
    {
      key: "5",
      label: "How long does a scan take?",
      children: <Paragraph>Most scans complete in 20-40 seconds depending on contract size and complexity.</Paragraph>,
    },
    {
      key: "6",
      label: "Do you support other blockchain languages?",
      children: <Paragraph>Currently we only support Aptos Move. Support for Sui Move and other languages is planned.</Paragraph>,
    },
  ];

  return (
    <div>
      <Title level={2}>Frequently Asked Questions</Title>
      <Collapse items={faqItems} />
    </div>
  );
}
