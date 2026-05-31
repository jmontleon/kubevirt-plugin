import React, { FC } from 'react';

import { V1VirtualMachineCondition } from '@kubevirt-ui-ext/kubevirt-api/kubevirt';
import PendingChangesBreadcrumb from '@kubevirt-utils/components/PendingChanges/PendingChangesBreadcrumb/PendingChangesBreadcrumb';
import { getPendingChangesByTab } from '@kubevirt-utils/components/PendingChanges/utils/helpers';
import { PendingChange } from '@kubevirt-utils/components/PendingChanges/utils/types';
import { VirtualMachineDetailsTab } from '@kubevirt-utils/constants/tabs-constants';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { List, ListItem } from '@patternfly/react-core';

type RestartPendingChangesProps = {
  pendingChanges: PendingChange[];
  restartRequiredCondition?: V1VirtualMachineCondition;
};

const RestartPendingChanges: FC<RestartPendingChangesProps> = ({
  pendingChanges,
  restartRequiredCondition,
}) => {
  const { t } = useKubevirtTranslation();

  const tabs = [
    VirtualMachineDetailsTab.Details,
    VirtualMachineDetailsTab.Scheduling,
    VirtualMachineDetailsTab.Environment,
    VirtualMachineDetailsTab.Network,
    VirtualMachineDetailsTab.SSH,
    VirtualMachineDetailsTab.InitialRun,
    VirtualMachineDetailsTab.Storage,
  ];

  const hasPendingChanges = pendingChanges?.some((change) => change?.hasPendingChange);

  return (
    <span>
      <p>
        {restartRequiredCondition?.message ||
          t('RestartRequired condition has been set on this VirtualMachine.')}
      </p>
      {hasPendingChanges && (
        <>
          <p>{t('Detected changes:')}</p>

          <List>
            {tabs.map((tab) => (
              <ListItem key={tab}>
                <PendingChangesBreadcrumb
                  pendingChanges={getPendingChangesByTab(pendingChanges, tab)}
                />
              </ListItem>
            ))}
          </List>
        </>
      )}
    </span>
  );
};

export default RestartPendingChanges;
