import * as React from 'react';

import { Skeleton, Stack, StackItem } from '@patternfly/react-core';

export const TemplatesCatalogDrawerFooterSkeleton: React.FC = React.memo(() => (
  <Stack className="template-catalog-drawer-info" hasGutter>
    <StackItem className="template-catalog-drawer-footer-section" component={
      <Stack hasGutter>
        <StackItem component={<Skeleton height="30px" width="40%" />} />
        <StackItem component={<Skeleton height="20px" width="60%" />} />
        <StackItem />
        <StackItem component={<Skeleton height="30px" width="30%" />} />
      </Stack>
    } />
  </Stack>
));
TemplatesCatalogDrawerFooterSkeleton.displayName = 'TemplatesCatalogDrawerFooterSkeleton';
