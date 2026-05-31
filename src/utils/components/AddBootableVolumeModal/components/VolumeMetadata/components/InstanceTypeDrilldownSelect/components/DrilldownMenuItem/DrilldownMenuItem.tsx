import React, { ComponentClass, FC, ReactNode } from 'react';

import { Divider, Menu, MenuItem } from '@patternfly/react-core';

type DrilldownMenuItemProps = {
  Icon?: ComponentClass;
  id: string;
  label: ReactNode;
};

const DrilldownMenuItem: FC<DrilldownMenuItemProps> = ({ children, Icon, id, label }) => (
  <MenuItem
    drilldownMenu={
      <Menu id={id}>
        <MenuItem direction="up" itemId={`${id}_breadcrumb`}>
          {label}
        </MenuItem>
        <Divider component="li" />
        {children}
      </Menu>
    }
    direction="down"
    icon={Icon && <Icon />}
    itemId={id}
  >
    {label}
  </MenuItem>
);

export default DrilldownMenuItem;
