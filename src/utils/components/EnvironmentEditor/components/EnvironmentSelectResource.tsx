import React, { FC, useRef, useState } from 'react';

import Loading from '@kubevirt-utils/components/Loading/Loading';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import {
  Alert,
  Divider,
  MenuSearch,
  MenuSearchInput,
  MenuToggle,
  SearchInput,
  Select,
  SelectGroup,
  SelectList,
} from '@patternfly/react-core';

import { EnvironmentKind, MapKindToAbbr } from '../constants';
import useEnvironmentsResources from '../hooks/useEnvironmentsResources';
import { EnvironmentOption } from '../utils';

import EnvironmentSelectOption from './EnvironmentSelectOption';

type EnvironmentSelectResourceProps = {
  diskName: string;
  environmentName?: string;
  environmentNamesSelected: string[];
  kind?: EnvironmentKind;
  namespace: string;
  onChange: (diskName: string, name: string, serial: string, kind: EnvironmentKind) => void;
  serial: string;
};

const EnvironmentSelectResource: FC<EnvironmentSelectResourceProps> = ({
  diskName,
  environmentName,
  environmentNamesSelected,
  kind,
  namespace,
  onChange,
  serial,
}) => {
  const { t } = useKubevirtTranslation();

  const [isOpen, setOpen] = useState(false);
  const [filterValue, setFilterValue] = useState('');
  const toggleRef = useRef<HTMLButtonElement>(null);

  const {
    configMaps,
    error: loadError,
    loaded,
    secrets,
    serviceAccounts,
  } = useEnvironmentsResources(namespace);

  const filteredSecrets = secrets?.filter(
    (secret) => !filterValue || secret.metadata.name.includes(filterValue),
  );
  const filteredConfigMaps = configMaps?.filter(
    (configMap) => !filterValue || configMap.metadata.name.includes(filterValue),
  );
  const filteredServiceAccounts = serviceAccounts?.filter(
    (serviceAccount) => !filterValue || serviceAccount.metadata.name.includes(filterValue),
  );

  if (!loaded) return <Loading />;

  if (loadError)
    return (
      <Alert
        className="co-alert co-alert--scrollable"
        isInline
        title={t('An error occurred')}
        variant="danger"
      >
        <div className="co-pre-line">{loadError?.message}</div>
      </Alert>
    );

  return (
    <Select
      onSelect={(event, value) => {
        const selection = value as EnvironmentOption;
        onChange(diskName, selection.getName(), serial, selection.getKind());
        setOpen(false);
        setFilterValue('');
      }}
      toggle={(toggleRefCallback) => (
        <MenuToggle
          ref={toggleRef}
          isExpanded={isOpen}
          onClick={() => setOpen((prev) => !prev)}
          style={{ width: '100%' }}
        >
          {kind ? (
            <>
              <span className={`co-m-resource-icon co-m-resource-${kind}`}>
                {MapKindToAbbr[kind]}
              </span>{' '}
            </>
          ) : null}
          {environmentName || t('Select a resource')}
        </MenuToggle>
      )}
      aria-labelledby="environment-name-header"
      isOpen={isOpen}
      maxMenuHeight="400px"
      onOpenChange={(open) => {
        setOpen(open);
        if (!open) setFilterValue('');
      }}
      selected={environmentName ? new EnvironmentOption(environmentName, kind) : undefined}
    >
      <MenuSearch>
        <MenuSearchInput>
          <SearchInput
            onChange={(_, val) => setFilterValue(val)}
            onClear={() => setFilterValue('')}
            value={filterValue}
          />
        </MenuSearchInput>
      </MenuSearch>
      <Divider />
      <SelectList>
        <SelectGroup key="group1" label={t('Secrets')}>
          {filteredSecrets.map((secret) => (
            <EnvironmentSelectOption
              isDisabled={environmentNamesSelected?.includes(secret.metadata.name)}
              key={secret.metadata.name}
              kind={EnvironmentKind.secret}
              name={secret.metadata.name}
            />
          ))}
        </SelectGroup>
        <Divider key="divider1" />
        <SelectGroup key="group2" label={t('Config Maps')}>
          {filteredConfigMaps.map((configMap) => (
            <EnvironmentSelectOption
              isDisabled={environmentNamesSelected?.includes(configMap.metadata.name)}
              key={configMap.metadata.name}
              kind={EnvironmentKind.configMap}
              name={configMap.metadata.name}
            />
          ))}
        </SelectGroup>
        <Divider key="divider2" />
        <SelectGroup key="group3" label={t('Service Accounts')}>
          {filteredServiceAccounts.map((serviceAccount) => (
            <EnvironmentSelectOption
              isDisabled={environmentNamesSelected?.includes(serviceAccount.metadata.name)}
              key={serviceAccount.metadata.name}
              kind={EnvironmentKind.serviceAccount}
              name={serviceAccount.metadata.name}
            />
          ))}
        </SelectGroup>
      </SelectList>
    </Select>
  );
};

export default EnvironmentSelectResource;
