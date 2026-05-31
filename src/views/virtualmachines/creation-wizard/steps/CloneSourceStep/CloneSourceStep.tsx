import React, { FC } from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Stack, StackItem, Title, TitleSizes } from '@patternfly/react-core';
import VirtualMachinesList from '@virtualmachines/creation-wizard/steps/CloneSourceStep/components/VirtualMachinesList/VirtualMachinesList';

const CloneSourceStep: FC = () => {
  const { t } = useKubevirtTranslation();

  return (
    <Stack hasGutter>
      <StackItem component={<Title headingLevel="h1" size={TitleSizes.lg}>{t('Source')}</Title>} />
      <StackItem component={t('Select a VM to clone.')} />
      <StackItem component={<VirtualMachinesList />} />
    </Stack>
  );
};

export default CloneSourceStep;
