import React, { useState } from 'react';
import { Flex, Progress, Button } from 'antd';
import "./MyProgress.css";

const MyProgress = () => {

  let [percent, setPercent] = useState(0);

  const increase = () => {

    if (percent < 100) {
      setPercent(percent + 10);
    }
  };

  const decrease = () => {

    if (percent > 0) {
      setPercent(percent - 10);
    }
  };

  return (

    <div className="main">

      <div className="box">

        <Flex vertical gap="large">

          <Progress percent={percent} />

          <Progress type="circle" percent={percent} />

        </Flex>

        <div className="btns">

          <Button type="primary" onClick={increase}>
            Increase
          </Button>

          <Button danger onClick={decrease}>
            Decrease
          </Button>

        </div>

      </div>

    </div>

  );
};

export default MyProgress;