import React, { FC } from 'react';

import { HyperConverged } from '@kubevirt-utils/hooks/useHyperConvergeConfiguration';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Stack, StackItem } from '@patternfly/react-core';
import ExpandSection from '@settings/ExpandSection/ExpandSection';
import { CLUSTER_TAB_IDS } from '@settings/search/constants';
import TemplatesAndImagesManagement from '@settings/tabs/ClusterTab/components/GeneralSettings/TemplatesAndImagesManagement/TemplatesAndImagesManagement';
import VMActionsConfirmation from '@settings/tabs/ClusterTab/components/GeneralSettings/VMActionsConfirmation/VMActionsConfirmation';

import AdvancedCDROMFeatures from './AdvancedCDROMFeatures/AdvancedCDROMFeatures';
import HideYamlTab from './HideYamlTab/HideYamlTab';
import LiveMigrationSection from './LiveMigrationSection/LiveMigrationSection';
import MemoryDensity from './MemoryDensity/MemoryDensity';
import SSHConfiguration from './SSHConfiguration/SSHConfiguration';

type GeneralSettingsProps = {
  hyperConvergeConfiguration: [hyperConvergeConfig: HyperConverged, loaded: boolean, error: any];
  newBadge?: boolean;
};

const GeneralSettings: FC<GeneralSettingsProps> = ({ hyperConvergeConfiguration, newBadge }) => {
  const { t } = useKubevirtTranslation();

  return (
    <ExpandSection
      searchItemId={CLUSTER_TAB_IDS.generalSettings}
      toggleText={t('General settings')}
    >
      <Stack hasGutter>
        <StackItem isFilled component={<LiveMigrationSection hyperConvergeConfiguration={hyperConvergeConfiguration} />} />
        <StackItem isFilled component={<MemoryDensity
            hyperConvergeConfiguration={hyperConvergeConfiguration}
            newBadge={newBadge}
          />} />
        <StackItem isFilled component={<SSHConfiguration newBadge={newBadge} />} />
        <StackItem isFilled component={<TemplatesAndImagesManagement
            hyperConvergeConfiguration={hyperConvergeConfiguration}
            newBadge={newBadge}
          />} />
        <StackItem isFilled component={<VMActionsConfirmation newBadge={newBadge} />} />
        <StackItem isFilled component={<HideYamlTab newBadge={newBadge} />} />
        <StackItem isFilled component={<AdvancedCDROMFeatures newBadge={newBadge} />} />
      </Stack>
    </ExpandSection>
  );
};
export default GeneralSettings;
