import React, { FC, useCallback, useMemo, useState } from 'react';

import Loading from '@kubevirt-utils/components/Loading/Loading';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import {
  Alert,
  Divider,
  MenuToggle,
  MenuToggleElement,
  Select,
  SelectGroup,
  SelectList,
  TextInputGroup,
  TextInputGroupMain,
} from '@patternfly/react-core';

import { EnvironmentKind, MapKindToAbbr } from '../constants';
import useEnvironmentsResources from '../hooks/useEnvironmentsResources';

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

  const {
    configMaps,
    error: loadError,
    loaded,
    secrets,
    serviceAccounts,
  } = useEnvironmentsResources(namespace);

  const filteredSecrets = useMemo(
    () =>
      secrets?.filter(
        (secret) => !filterValue || secret.metadata.name.includes(filterValue),
      ) || [],
    [secrets, filterValue],
  );

  const filteredConfigMaps = useMemo(
    () =>
      configMaps?.filter(
        (configMap) => !filterValue || configMap.metadata.name.includes(filterValue),
      ) || [],
    [configMaps, filterValue],
  );

  const filteredServiceAccounts = useMemo(
    () =>
      serviceAccounts?.filter(
        (serviceAccount) =>
          !filterValue || serviceAccount.metadata.name.includes(filterValue),
      ) || [],
    [serviceAccounts, filterValue],
  );

  const onSelect = useCallback(
    (_event: React.MouseEvent | undefined, value: string) => {
      // Determine the kind from the value by checking which list contains it
      const isSecret = secrets?.some((s) => s.metadata.name === value);
      const isConfigMap = configMaps?.some((cm) => cm.metadata.name === value);
      const selectedKind = isSecret
        ? EnvironmentKind.secret
        : isConfigMap
          ? EnvironmentKind.configMap
          : EnvironmentKind.serviceAccount;
      onChange(diskName, value as string, serial, selectedKind);
      setOpen(false);
      setFilterValue('');
    },
    [configMaps, diskName, onChange, secrets, serial],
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
      toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
        <MenuToggle
          isExpanded={isOpen}
          isFullWidth
          onClick={() => setOpen((prev) => !prev)}
          ref={toggleRef}
        >
          {kind && (
            <span className={`co-m-resource-icon co-m-resource-${kind}`}>
              {MapKindToAbbr[kind]}
            </span>
          )}
          {environmentName || t('Select a resource')}
        </MenuToggle>
      )}
      aria-labelledby="environment-name-header"
      isOpen={isOpen}
      onOpenChange={setOpen}
      onSelect={onSelect}
      selected={environmentName}
    >
      <TextInputGroup>
        <TextInputGroupMain
          onChange={(_event, val) => setFilterValue(val)}
          placeholder={t('Filter')}
          value={filterValue}
        />
      </TextInputGroup>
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
