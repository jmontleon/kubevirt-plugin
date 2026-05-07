import React, { FC } from 'react';

import { SelectOption } from '@patternfly/react-core';

import { EnvironmentKind, MapKindToAbbr } from '../constants';

type EnvironmentSelectOptionProps = {
  isDisabled?: boolean;
  kind: EnvironmentKind;
  name: string;
};

const EnvironmentSelectOption: FC<EnvironmentSelectOptionProps> = ({ isDisabled, kind, name }) => (
  <SelectOption isDisabled={isDisabled} value={name} description={kind}>
    <span className="sr-only">{kind}</span>
    <span className={`co-m-resource-icon co-m-resource-${kind}`}>{MapKindToAbbr[kind]}</span>
    {name}
  </SelectOption>
);

export default EnvironmentSelectOption;
