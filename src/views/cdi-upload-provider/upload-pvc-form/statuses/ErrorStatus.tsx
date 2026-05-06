import React from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Button, EmptyStateBody, Title } from '@patternfly/react-core';

type ErrorStatusProps = {
  error: any;
  onErrorClick: () => void;
};

const ErrorStatus: React.FC<ErrorStatusProps> = ({ error, onErrorClick }) => {
  const { t } = useKubevirtTranslation();
  return (
    <>
      <Title headingLevel="h4" size="lg">
        {t('Error uploading data')}
      </Title>
      <EmptyStateBody>{error}</EmptyStateBody>
      <Button id="cdi-upload-error-btn" onClick={onErrorClick} variant="primary">
        {error ? t('Back to form') : t('View PersistentVolumeClaim details')}
      </Button>
    </>
  );
};

export default ErrorStatus;
