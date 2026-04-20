import * as React from 'react';

import { ColoredIconProps } from '@openshift-console/dynamic-plugin-sdk';
import { SyncAltIcon } from '@patternfly/react-icons';
import { t_temp_dev_tbd as blueInfoColor /* CODEMODS: you should update this color token, original v5 token was global_palette_blue_300 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";

const BlueSyncIcon: React.FC<ColoredIconProps> = ({ className, title }) => (
  <SyncAltIcon className={className} color={blueInfoColor.value} title={title} />
);

export default BlueSyncIcon;
