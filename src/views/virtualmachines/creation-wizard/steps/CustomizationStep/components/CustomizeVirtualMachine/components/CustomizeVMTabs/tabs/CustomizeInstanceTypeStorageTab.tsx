import React from 'react';

import { V1VirtualMachine } from '@kubevirt-ui-ext/kubevirt-api/kubevirt';
import EnvironmentForm from '@kubevirt-utils/components/EnvironmentEditor/EnvironmentForm';
import Loading from '@kubevirt-utils/components/Loading/Loading';
import { getDataVolumeTemplates, getDisks, getVolumes } from '@kubevirt-utils/resources/vm';
import {
  updateCustomizeInstanceType,
  updateVMCustomizeIT,
} from '@kubevirt-utils/store/customizeInstanceType';
import { vmSignal } from '@kubevirt-utils/store/customizeInstanceType';
import { Divider, Grid, GridItem } from '@patternfly/react-core';
import { useSignals } from '@preact/signals-react/runtime';
import DiskList from '@virtualmachines/details/tabs/configuration/storage/components/tables/disk/DiskList';

const CustomizeInstanceTypeStorageTab = () => {
  useSignals();
  const vm = vmSignal.value;

  if (!vm) {
    return <Loading />;
  }

  return (
    <Grid hasGutter>
      <GridItem>
        <DiskList
          onDiskUpdate={(updatedVM: V1VirtualMachine) => {
            const vmModified = updateCustomizeInstanceType([
              {
                data: getDisks(updatedVM),
                path: `spec.template.spec.domain.devices.disks`,
              },
              {
                data: getVolumes(updatedVM),
                path: `spec.template.spec.volumes`,
              },
              {
                data: getDataVolumeTemplates(updatedVM),
                path: `spec.dataVolumeTemplates`,
              },
            ]);

            return Promise.resolve(vmModified ?? updatedVM);
          }}
          customize
          vm={vm}
        />
      </GridItem>
      <GridItem>
        <Divider />
      </GridItem>
      <GridItem>
        <EnvironmentForm updateVM={updateVMCustomizeIT} vm={vm} />
      </GridItem>
    </Grid>
  );
};

export default CustomizeInstanceTypeStorageTab;
