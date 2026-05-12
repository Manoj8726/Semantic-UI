import React from 'react';
import { Flex, Spin } from 'antd';
const Load = () => (
  <Flex align="center" gap="medium">
    <Spin size="small" />
    <Spin />
    <Spin size="large" />
  </Flex>
);
export default Load;