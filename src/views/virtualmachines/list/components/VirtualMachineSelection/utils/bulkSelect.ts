import { V1VirtualMachine } from '@kubevirt-ui-ext/kubevirt-api/kubevirt';
import { BulkSelectValue } from '@patternfly/react-component-groups/dist/dynamic/BulkSelect';
import { deselectAllVMs, deselectVM, selectAllVMs } from '@virtualmachines/list/selectedVMs';

export const handleBulkSelect = (
  value: BulkSelectValue,
  vms: V1VirtualMachine[],
  currentPageVMs: V1VirtualMachine[],
) => {
  if (value === 'none') {
    deselectAllVMs();
    return;
  }

  if (value === 'page') {
    selectAllVMs(currentPageVMs);
    return;
  }

  if (value === 'all') {
    selectAllVMs(vms);
    return;
  }

  if (value === 'nonePage') {
    currentPageVMs.forEach(deselectVM);
  }
};
