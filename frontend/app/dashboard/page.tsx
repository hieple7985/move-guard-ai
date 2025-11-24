"use client";

import { useState } from "react";
import Card from "antd/es/card";
import Row from "antd/es/row";
import Col from "antd/es/col";
import Statistic from "antd/es/statistic";
import Typography from "antd/es/typography";
import Table from "antd/es/table";
import Tag from "antd/es/tag";
import Progress from "antd/es/progress";
import Space from "antd/es/space";
import Button from "antd/es/button";
import Select from "antd/es/select";
import {
  FileTextOutlined,
  SafetyOutlined,
  BugOutlined,
  ClockCircleOutlined,
  TrophyOutlined,
  LineChartOutlined,
  DownloadOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("7d");

  // Mock data
  const stats = {
    totalScans: 24,
    avgScore: 87,
    totalIssues: 156,
    criticalIssues: 3,
  };

  const recentScans = [
    {
      key: "1",
      name: "TokenSwap.move",
      date: "2024-11-24 14:30",
      score: 85,
      issues: 2,
      status: "completed",
    },
    {
      key: "2",
      name: "NFTMarket.move",
      date: "2024-11-23 10:15",
      score: 92,
      issues: 1,
      status: "completed",
    },
    {
      key: "3",
      name: "Governance.move",
      date: "2024-11-22 16:45",
      score: 78,
      issues: 3,
      status: "completed",
    },
    {
      key: "4",
      name: "Staking.move",
      date: "2024-11-21 09:20",
      score: 95,
      issues: 0,
      status: "completed",
    },
    {
      key: "5",
      name: "Treasury.move",
      date: "2024-11-20 13:00",
      score: 82,
      issues: 2,
      status: "completed",
    },
  ];

  const vulnerabilityDistribution = [
    { severity: "Critical", count: 3, color: "#dc2626" },
    { severity: "High", count: 8, color: "#ea580c" },
    { severity: "Medium", count: 15, color: "#eab308" },
    { severity: "Low", count: 12, color: "#22c55e" },
  ];

  const columns = [
    {
      title: "Contract Name",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <FileTextOutlined style={{ color: "#6366f1" }} />
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: "Scan Date",
      dataIndex: "date",
      key: "date",
      render: (text: string) => (
        <Space size={4}>
          <ClockCircleOutlined style={{ color: "#94a3b8" }} />
          <Text type="secondary">{text}</Text>
        </Space>
      ),
    },
    {
      title: "Security Score",
      dataIndex: "score",
      key: "score",
      render: (score: number) => {
        const color = score >= 90 ? "#10b981" : score >= 80 ? "#22c55e" : score >= 70 ? "#eab308" : "#ea580c";
        return (
          <Space>
            <Progress
              type="circle"
              percent={score}
              width={40}
              strokeColor={color}
              format={(percent) => `${percent}`}
            />
            <Text strong style={{ color }}>
              {score}/100
            </Text>
          </Space>
        );
      },
    },
    {
      title: "Issues",
      dataIndex: "issues",
      key: "issues",
      render: (issues: number) => (
        <Tag color={issues === 0 ? "success" : issues <= 2 ? "warning" : "error"}>
          {issues} {issues === 1 ? "issue" : "issues"}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color="success" icon={<SafetyOutlined />}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Space>
          <Button type="link" size="small">
            View Report
          </Button>
          <Button type="link" size="small" icon={<DownloadOutlined />}>
            Export
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "48px 24px", background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <Title level={1}>Security Dashboard</Title>
            <Text style={{ fontSize: 16, color: "#94a3b8" }}>
              Monitor your smart contract security metrics
            </Text>
          </div>
          <Select
            value={timeRange}
            onChange={setTimeRange}
            style={{ width: 120 }}
            options={[
              { value: "24h", label: "Last 24h" },
              { value: "7d", label: "Last 7 days" },
              { value: "30d", label: "Last 30 days" },
              { value: "all", label: "All time" },
            ]}
          />
        </div>

        {/* Stats Cards */}
        <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Scans"
                value={stats.totalScans}
                prefix={<FileTextOutlined style={{ color: "#6366f1" }} />}
                valueStyle={{ color: "#6366f1" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Average Score"
                value={stats.avgScore}
                suffix="/ 100"
                prefix={<TrophyOutlined style={{ color: "#22c55e" }} />}
                valueStyle={{ color: "#22c55e" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Issues"
                value={stats.totalIssues}
                prefix={<BugOutlined style={{ color: "#eab308" }} />}
                valueStyle={{ color: "#eab308" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Critical Issues"
                value={stats.criticalIssues}
                prefix={<SafetyOutlined style={{ color: "#dc2626" }} />}
                valueStyle={{ color: "#dc2626" }}
              />
            </Card>
          </Col>
        </Row>

        {/* Charts Row */}
        <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
          <Col xs={24} lg={16}>
            <Card
              title={
                <Space>
                  <LineChartOutlined />
                  <span>Security Trend</span>
                </Space>
              }
            >
              <div style={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Text type="secondary">Chart will be implemented with Recharts</Text>
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Vulnerability Distribution">
              <Space direction="vertical" style={{ width: "100%" }} size="large">
                {vulnerabilityDistribution.map((item) => (
                  <div key={item.severity}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <Text strong>{item.severity}</Text>
                      <Text strong style={{ color: item.color }}>
                        {item.count}
                      </Text>
                    </div>
                    <Progress
                      percent={(item.count / 38) * 100}
                      strokeColor={item.color}
                      showInfo={false}
                    />
                  </div>
                ))}
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Recent Scans Table */}
        <Card
          title={
            <Space>
              <FileTextOutlined />
              <span>Recent Scans</span>
            </Space>
          }
        >
          <Table
            columns={columns}
            dataSource={recentScans}
            pagination={{ pageSize: 5 }}
            scroll={{ x: 1000 }}
          />
        </Card>
      </div>
    </div>
  );
}
