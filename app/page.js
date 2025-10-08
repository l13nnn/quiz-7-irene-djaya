"use client";

import React, { useState } from 'react';
import { Button, Modal, Tabs, Collapse, message } from 'antd';

const { Panel } = Collapse;

export default function QuizAdvanced() {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    setIsModalVisible(false);
    message.success('Info has been successfully closed.');
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    message.success('Info has been successfully closed.');
  };

  const tabItems = [
    {
      key: 'details',
      label: 'Details',
      children: (
        <div>
          <p><strong>What is Ant Design?</strong></p>
          <p>Ant Design is an open-source UI (User Interface) Design System and Component Library developed by Ant Group (an Alibaba affiliated company).</p>
        </div>
      ),
    },
    {
      key: 'more-info',
      label: 'More Info',
      children: (
        <div>
          <p><strong>What are the main features of Ant Design?</strong></p>
          <p>Ant Design provides over 60 ready-to-use, high-quality components (such as Table, Form, Button, Modal, DatePicker, Layout, etc.) to cover almost all business UI needs.</p>
        </div>
      ),
    },
  ];

  const collapseData = [
    {
      key: 'faq-1',
      header: 'What are the advantages of Ant Design?',
      text: 'Ant Design is ideal for internal projects or business applications that require a clean, consistent look without a lot of custom styling.',
    },
    {
      key: 'faq-2',
      header: 'What are the disadvantages of Ant Design?',
      text: 'Ant Design provides many complete features and components, the final bundle size (file size) can be large if not optimized.',
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Button type="primary" onClick={showModal}>Show Info</Button>
      <hr style={{ margin: '30px 0' }} />
      <h2>Frequently Asked Questions (FAQ)</h2>
      <Collapse accordion>
        {collapseData.map(item => (
          <Panel header={item.header} key={item.key}>
            <p>{item.text}</p>
          </Panel>
        ))}
      </Collapse>
      <Modal
        title="Information"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        width={600} 
      >
        <p>We provide information about Ant Design.</p>
        <Tabs defaultActiveKey="details" items={tabItems} />
      </Modal>
    </div>
  );
}