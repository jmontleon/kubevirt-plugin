import React, { FC } from 'react';

import { Split, SplitItem } from '@patternfly/react-core';
import { TemplatesCatalogFilters } from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/components/TemplatesToolbar/components/TemplatesCatalogFilters/TemplatesCatalogFilters';
import { TemplatesCatalogProjectsDropdown } from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/components/TemplatesToolbar/components/TemplatesCatalogProjectsDropdown/TemplatesCatalogProjectsDropdown';
import TemplatesCatalogStyleToggle from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/components/TemplatesToolbar/components/TemplatesCatalogStyleToggle';
import TemplatesSearchInput from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/components/TemplatesToolbar/components/TemplatesSearchInput';
import { CATALOG_FILTERS } from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/utils/consts';
import { TemplateFilters } from '@virtualmachines/creation-wizard/steps/TemplateStep/components/TemplatesCatalog/utils/types';

type TemplatesToolbarProps = {
  filters: TemplateFilters;
  onFilterChange: (type: CATALOG_FILTERS, value: boolean | string) => void;
};

const TemplatesToolbar: FC<TemplatesToolbarProps> = ({ filters, onFilterChange }) => {
  return (
    <Split hasGutter>
      <SplitItem component={<TemplatesCatalogProjectsDropdown
          onChange={(project) => onFilterChange(CATALOG_FILTERS.NAMESPACE, project)}
          selectedProject={filters.namespace}
        />} />
      <SplitItem component={<TemplatesCatalogFilters filters={filters} onFilterChange={onFilterChange} />} />
      <SplitItem component={<TemplatesSearchInput filters={filters} onFilterChange={onFilterChange} />} />
      <SplitItem isFilled />
      <SplitItem component={<TemplatesCatalogStyleToggle filters={filters} onFilterChange={onFilterChange} />} />
    </Split>
  );
};

export default TemplatesToolbar;
