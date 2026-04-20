import * as React from 'react';

import { ColoredIconProps } from '@openshift-console/dynamic-plugin-sdk';
import { UnknownIcon } from '@patternfly/react-icons';
import { t_temp_dev_tbd as disabledColor /* CODEMODS: you should update this color token, original v5 token was global_disabled_color_100 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";

const GrayUnknownIcon: React.FC<ColoredIconProps> = ({ className, title }) => (
  <UnknownIcon className={className} color={disabledColor.value} title={title} />
);

export default GrayUnknownIcon;
