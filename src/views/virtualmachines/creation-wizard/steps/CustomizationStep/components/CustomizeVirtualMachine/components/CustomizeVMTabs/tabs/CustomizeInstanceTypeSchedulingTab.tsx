import React from 'react';

import Loading from '@kubevirt-utils/components/Loading/Loading';
import { updateVMCustomizeIT } from '@kubevirt-utils/store/customizeInstanceType';
import { vmSignal } from '@kubevirt-utils/store/customizeInstanceType';
import { Page } from '@patternfly/react-core';
import SchedulingSection from '@virtualmachines/details/tabs/configuration/scheduling/components/SchedulingSection';

const CustomizeInstanceTypeSchedulingTab = () => {
  const vm = vmSignal.value;

  if (!vm) {
    return <Loading />;
  }

  return (
    <Page>
      <SchedulingSection onSubmit={updateVMCustomizeIT} vm={vm} />
    </Page>
  );
};

export default CustomizeInstanceTypeSchedulingTab;
