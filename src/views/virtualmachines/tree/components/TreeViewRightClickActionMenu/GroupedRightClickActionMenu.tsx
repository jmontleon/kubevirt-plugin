import React, { FC } from 'react';

import ActionDropdownItem from '@kubevirt-utils/components/ActionDropdownItem/ActionDropdownItem';
import { ActionDropdownItemType } from '@kubevirt-utils/components/ActionsDropdown/constants';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Divider, MenuGroup, MenuList } from '@patternfly/react-core';

import useGroupedActions from './hooks/useGroupedActions';
import { RightClickActionMenuProps } from './RightClickActionMenu';
import RightClickMenuWrapper from './RightClickMenuWrapper';

type GroupedRightClickActionMenuProps = RightClickActionMenuProps & {
  createVMAction?: ActionDropdownItemType;
};

const GroupedRightClickActionMenu: FC<GroupedRightClickActionMenuProps> = ({
  actions,
  createVMAction,
  hideMenu,
  nestedLevel,
  triggerRef,
}) => {
  const { t } = useKubevirtTranslation();
  const { bottomActions, manageVMsActions } = useGroupedActions(actions);

  return (
    <RightClickMenuWrapper nestedLevel={nestedLevel} triggerRef={triggerRef}>
      <MenuList>
        {createVMAction && (
          <>
            <MenuGroup>
              <ActionDropdownItem
                action={createVMAction}
                key={createVMAction.id}
                setIsOpen={hideMenu}
              />
            </MenuGroup>
            <Divider />
          </>
        )}
        <MenuGroup label={t('Manage all VMs')}>
          {manageVMsActions.map((action) => (
            <ActionDropdownItem action={action} key={action.id} setIsOpen={hideMenu} />
          ))}
        </MenuGroup>
        <Divider />
        <MenuGroup>
          {bottomActions.map((action) => (
            <ActionDropdownItem action={action} key={action.id} setIsOpen={hideMenu} />
          ))}
        </MenuGroup>
      </MenuList>
    </RightClickMenuWrapper>
  );
};

export default GroupedRightClickActionMenu;
