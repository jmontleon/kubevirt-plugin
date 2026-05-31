import React, { FC } from 'react';

import { V1VirtualMachineInstance } from '@kubevirt-ui-ext/kubevirt-api/kubevirt';
import DescriptionItem from '@kubevirt-utils/components/DescriptionItem/DescriptionItem';
import NodeSelectorDetailItem from '@kubevirt-utils/components/NodeSelectorDetailItem/NodeSelectorDetailItem';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import {
  DescriptionList,
  DescriptionListGroup,
  Grid,
  GridItem,
  PageSection,
} from '@patternfly/react-core';

import Affinity from './Affinity/Affinity';
import Descheduler from './Descheduler/Descheduler';
import DedicatedResources from './DeticatedResources/DedicatedResources';
import EvictionStrategy from './EvictionStrategy/EvictionStrategy';
import Tolerations from './Tolerations/Tolerations';

type VirtualMachinesInstancePageSchedulingTabProps = {
  obj: V1VirtualMachineInstance;
};

const VirtualMachinesInstancePageSchedulingTab: FC<
  VirtualMachinesInstancePageSchedulingTabProps
> = ({ obj: vmi }) => {
  const { t } = useKubevirtTranslation();

  return (
    <PageSection>
      <Grid hasGutter>
        <GridItem span={6}>
          <DescriptionList>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<NodeSelectorDetailItem nodeSelector={vmi?.spec?.nodeSelector} />}
                descriptionHeader={t('Node selector')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<Tolerations vmi={vmi} />}
                descriptionHeader={t('Tolerations')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<Affinity vmi={vmi} />}
                descriptionHeader={t('Affinity rules')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<Descheduler vmi={vmi} />}
                descriptionHeader={t('Descheduler')}
              />
            </DescriptionListGroup>
          </DescriptionList>
        </GridItem>
        <GridItem span={6}>
          <DescriptionList>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<DedicatedResources vmi={vmi} />}
                descriptionHeader={t('Dedicated resources')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <DescriptionItem
                descriptionData={<EvictionStrategy vmi={vmi} />}
                descriptionHeader={t('Eviction strategy')}
              />
            </DescriptionListGroup>
          </DescriptionList>
        </GridItem>
      </Grid>
    </PageSection>
  );
};

export default VirtualMachinesInstancePageSchedulingTab;
