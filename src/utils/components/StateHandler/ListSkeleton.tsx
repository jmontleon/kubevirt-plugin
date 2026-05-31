import React, { FC } from 'react';

import { Flex, Skeleton, Stack, StackItem } from '@patternfly/react-core';

const ListSkeleton: FC = () => (
  <div>
    <Stack hasGutter>
      <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }}>
        <Skeleton fontSize="2xl" width="30%" />
        <Skeleton fontSize="2xl" width="30%" />
        <Skeleton fontSize="2xl" width="30%" />
      </Flex>

      <StackItem component={<Skeleton fontSize="lg" />} />
      <StackItem component={<Skeleton fontSize="lg" />} />
      <StackItem component={<Skeleton fontSize="lg" />} />
      <StackItem component={<Skeleton fontSize="lg" />} />
    </Stack>
  </div>
);

export default ListSkeleton;
