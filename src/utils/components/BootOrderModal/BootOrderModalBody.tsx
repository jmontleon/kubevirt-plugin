import React from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import {
  BootableDeviceType,
  DeviceType,
} from '@kubevirt-utils/resources/vm/utils/boot-order/bootOrder';
import {
  Button,
  DataList,
  DataListCell,
  DataListControl,
  DataListDragButton,
  DataListItemCells,
  DataListItemRow,
  Split,
  SplitItem,
} from '@patternfly/react-core';
import { DragDropSort, DraggableObject } from '@patternfly/react-drag-drop';
import { MinusCircleIcon } from '@patternfly/react-icons';

import { BootOrderEmptyState } from './BootOrderEmptyState';
import DeviceTypeIcon from './DeviceTypeIcon';

export const BootOrderModalBody: React.FC<{
  changeEditMode: (isEditMode: boolean) => void;
  devices: BootableDeviceType[];
  isEditMode: boolean;
  onChange: (disks: BootableDeviceType[]) => void;
}> = ({ changeEditMode, devices, isEditMode, onChange }) => {
  const { t } = useKubevirtTranslation();

  const onDrop = (
    _event: any,
    newItems: DraggableObject[],
    oldIndex?: number,
    newIndex?: number,
  ) => {
    if (oldIndex !== undefined && newIndex !== undefined) {
      const reordered = Array.from(devices);
      const [removed] = reordered.splice(oldIndex, 1);
      reordered.splice(newIndex, 0, removed);
      const newBootableDevices = reordered.map((device, index) => ({
        ...device,
        value: { ...device.value, bootOrder: index + 1 },
      }));
      onChange(newBootableDevices);
    }
  };

  // Remove a bootOrder from a device by index.
  const onDelete = (name: string) => {
    const deviceToUpdate = devices.find((d) => d.value.name === name);

    const newDevices = [
      ...devices.filter((device) => device.value.name !== name),
      { ...deviceToUpdate, value: { ...deviceToUpdate.value, bootOrder: undefined } },
    ];

    onChange(newDevices);
  };

  const showEmpty = devices.length === 0 && !isEditMode;

  const draggableItems: DraggableObject[] = devices.map(({ type, value }, index) => ({
    content: (
      <DataListItemRow>
        <DataListControl>
          <DataListDragButton
            aria-describedby="Press space or enter to begin dragging, and use the arrow keys to navigate up or down. Press enter to confirm the drag, or any other key to cancel the drag operation."
            aria-label="Reorder"
            aria-labelledby={value.name}
            aria-pressed="false"
          />
        </DataListControl>
        <DataListItemCells
          dataListCells={[
            <DataListCell key={value.name}>
              <Split>
                <SplitItem isFilled>
                  <span id={value.name}>{value.name}</span>

                  <span className="pf-u-ml-sm">
                    <DeviceTypeIcon type={type as DeviceType} />
                  </span>
                </SplitItem>
                <SplitItem>
                  {index !== devices.length - 1 && (
                    <Button
                      className="kubevirt-boot-order__delete-btn"
                      id={`${value.name}-delete-btn`}
                      onClick={() => onDelete(value.name)}
                      variant="link"
                    >
                      <MinusCircleIcon />
                    </Button>
                  )}
                </SplitItem>
              </Split>
            </DataListCell>,
          ]}
        />
      </DataListItemRow>
    ),
    id: value.name,
  }));

  return (
    <>
      {showEmpty ? (
        <BootOrderEmptyState
          message={t(
            'VirtualMachine will attempt to boot from disks by order of apearance in YAML file',
          )}
          onClick={() => {
            changeEditMode(true);
          }}
          addItemDisabledMessage={t('All sources selected')}
          addItemIsDisabled={devices.length === 0}
          addItemMessage={t('Add source')}
          title={t('No resource selected')}
        />
      ) : (
        <DragDropSort items={draggableItems} onDrop={onDrop} variant="DataList">
          <DataList aria-label="draggable data list example" />
        </DragDropSort>
      )}
    </>
  );
};
