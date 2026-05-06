import React, { FC } from 'react';

import { V1VirtualMachineInstance } from '@kubevirt-ui/kubevirt-api/kubevirt';
import NodeSelectorDetailItem from '@kubevirt-utils/components/NodeSelectorDetailItem/NodeSelectorDetailItem';
import VirtualMachineDescriptionItem from '@kubevirt-utils/components/VirtualMachineDescriptionItem/VirtualMachineDescriptionItem';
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
    <PageSection variant="secondary">
      <Grid hasGutter>
        <GridItem span={6}>
          <DescriptionList className="pf-c-description-list">
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
                descriptionData={<NodeSelectorDetailItem nodeSelector={vmi?.spec?.nodeSelector} />}
                descriptionHeader={t('Node selector')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
                descriptionData={<Tolerations vmi={vmi} />}
                descriptionHeader={t('Tolerations')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
                descriptionData={<Affinity vmi={vmi} />}
                descriptionHeader={t('Affinity rules')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
                descriptionData={<Descheduler vmi={vmi} />}
                descriptionHeader={t('Descheduler')}
              />
            </DescriptionListGroup>
          </DescriptionList>
        </GridItem>
        <GridItem span={6}>
          <DescriptionList className="pf-c-description-list">
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
                descriptionData={<DedicatedResources vmi={vmi} />}
                descriptionHeader={t('Dedicated resources')}
              />
            </DescriptionListGroup>
            <DescriptionListGroup>
              <VirtualMachineDescriptionItem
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
