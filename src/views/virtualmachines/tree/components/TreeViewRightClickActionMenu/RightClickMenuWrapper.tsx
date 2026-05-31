import React, { FC } from 'react';

import { Menu, MenuContent, Popper } from '@patternfly/react-core';

import {
  BASE_MENU_MARGIN,
  MENU_DISTANCE,
  NESTED_LEVEL_MENU_MARGIN,
  RIGHT_CLICK_MENU_Z_INDEX,
} from './constants';

type RightClickMenuWrapperProps = {
  nestedLevel: number;
  triggerRef: () => HTMLElement | null;
};

const RightClickMenuWrapper: FC<RightClickMenuWrapperProps> = ({
  children,
  nestedLevel,
  triggerRef,
}) => (
  <Popper
    popper={
      <div style={{ zIndex: RIGHT_CLICK_MENU_Z_INDEX }}>
        <Menu
          className="right-click-action-menu"
          containsFlyout
          style={{
            marginLeft: `${BASE_MENU_MARGIN + nestedLevel * NESTED_LEVEL_MENU_MARGIN}px`,
            marginTop: `${MENU_DISTANCE}px`,
          }}
        >
          <MenuContent>{children}</MenuContent>
        </Menu>
      </div>
    }
    isVisible
    triggerRef={triggerRef}
  />
);

export default RightClickMenuWrapper;
