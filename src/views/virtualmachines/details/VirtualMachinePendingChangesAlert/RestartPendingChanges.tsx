import React, { FC } from 'react';

import { V1VirtualMachineCondition } from '@kubevirt-ui/kubevirt-api/kubevirt';
import PendingChangesBreadcrumb from '@kubevirt-utils/components/PendingChanges/PendingChangesBreadcrumb/PendingChangesBreadcrumb';
import { getPendingChangesByTab } from '@kubevirt-utils/components/PendingChanges/utils/helpers';
import { PendingChange } from '@kubevirt-utils/components/PendingChanges/utils/types';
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

  const pendingChangesTabs = getPendingChangesByTab(pendingChanges);
  const {
    pendingChangesDetailsTab,
    pendingChangesDisksTab,
    pendingChangesEnvTab,
    pendingChangesNICsTab,
    pendingChangesSchedulingTab,
    pendingChangesScriptsTab,
  } = pendingChangesTabs;

  return (
    <span>
      {restartRequiredCondition?.message ||
        t(
          'The following areas have pending changes that will be applied when this VirtualMachine is restarted.',
        )}

      <List>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesDetailsTab} />
        </ListItem>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesSchedulingTab} />
        </ListItem>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesEnvTab} />
        </ListItem>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesNICsTab} />
        </ListItem>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesScriptsTab} />
        </ListItem>
        <ListItem>
          <PendingChangesBreadcrumb pendingChanges={pendingChangesDisksTab} />
        </ListItem>
      </List>
    </span>
  );
};

export default RestartPendingChanges;
