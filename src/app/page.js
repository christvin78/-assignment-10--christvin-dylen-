"use client";

import { Row, Col, Button, Typography, Card } from "antd";

const { Title, Paragraph } = Typography;

export default function Page() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f7fa",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "900px",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        }}
        bodyStyle={{ padding: "40px" }}
      >
        <Row gutter={[32, 32]} align="middle" justify="center">
          {/* Left column */}
          <Col xs={24} md={12} style={{ textAlign: "center" }}>
            <Title level={2} style={{ marginBottom: "16px" }}>
              Welcome
            </Title>
            <Paragraph style={{ fontSize: "16px", color: "#555" }}>
              This is a responsive layout using Ant Design Grid. Resize the
              screen to see how it adapts beautifully!
            </Paragraph>
          </Col>

          {/* Right column */}
          <Col xs={24} md={12} style={{ textAlign: "center" }}>
            <Button
              type="primary"
              size="large"
              style={{
                borderRadius: "8px",
                padding: "0 32px",
                fontWeight: "500",
                height: "45px",
              }}
            >
              Click Me
            </Button>
          </Col>
        </Row>
      </Card>
    </div>
  );
}
