import React, { FC } from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Badge, Split, SplitItem } from '@patternfly/react-core';

import './TemplateRowAvailableSource.scss';

type TemplateRowAvailableSourceProps = {
  isBootSourceAvailable: boolean;
  source: string;
};

const TemplateRowAvailableSource: FC<TemplateRowAvailableSourceProps> = ({
  isBootSourceAvailable,
  source,
}) => {
  const { t } = useKubevirtTranslation();

  return (
    <Split hasGutter>
      <SplitItem className="template-row-available-source__source" component={source} />
      {isBootSourceAvailable && (
        <SplitItem component={<Badge key="available-boot">{t('Source available')}</Badge>} />
      )}
    </Split>
  );
};

export default TemplateRowAvailableSource;
