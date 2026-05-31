import React, { FC } from 'react';
import DedicatedResources from 'src/views/templates/details/tabs/scheduling/components//DedicatedResources';
import EvictionStrategy from 'src/views/templates/details/tabs/scheduling/components//EvictionStrategy';

import { updateTemplate } from '@kubevirt-utils/resources/template';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

import { TemplateSchedulingGridProps } from './TemplateSchedulingLeftGrid';

const TemplateSchedulingRightGrid: FC<TemplateSchedulingGridProps> = ({ editable, template }) => {
  return (
    <DescriptionList>
      <DescriptionListGroup>
        <DedicatedResources editable={editable} onSubmit={updateTemplate} template={template} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <EvictionStrategy editable={editable} onSubmit={updateTemplate} template={template} />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default TemplateSchedulingRightGrid;
