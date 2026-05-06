import React, { FC } from 'react';

import { ColoredIconProps } from '@openshift-console/dynamic-plugin-sdk';
import { ArrowCircleUpIcon } from '@patternfly/react-icons';
import { t_global_text_color_subtle as blueDefaultColor } from '@patternfly/react-tokens';
const BlueArrowCircleUpIcon: FC<ColoredIconProps> = ({ className, title }) => (
  <ArrowCircleUpIcon className={className} color={blueDefaultColor.value} title={title} />
);

export default BlueArrowCircleUpIcon;
