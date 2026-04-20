import React, { FC } from 'react';

import { ColoredIconProps } from '@openshift-console/dynamic-plugin-sdk';
import { ArrowCircleUpIcon } from '@patternfly/react-icons';
import { t_temp_dev_tbd as blueDefaultColor /* CODEMODS: you should update this color token, original v5 token was global_Color_200 */ } from '@patternfly/react-tokens';
const BlueArrowCircleUpIcon: FC<ColoredIconProps> = ({ className, title }) => (
  <ArrowCircleUpIcon className={className} color={blueDefaultColor.value} title={title} />
);

export default BlueArrowCircleUpIcon;
