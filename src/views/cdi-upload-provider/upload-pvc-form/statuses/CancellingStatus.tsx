import React from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { EmptyState, EmptyStateBody, Spinner, Title } from '@patternfly/react-core';

const CancellingStatus: React.FC = () => {
  const { t } = useKubevirtTranslation();
  return (
    <EmptyState icon={Spinner}>
      <Title headingLevel="h4" size="lg">
        {t('Cancelling upload')}
      </Title>
      <EmptyStateBody> {t('Resources are being removed, please wait.')}</EmptyStateBody>
    </EmptyState>
  );
};

export default CancellingStatus;
