import React, { FC } from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import {
  Checkbox,
  Flex,
  FlexItem,
  FormGroup,
  Radio,
  Stack,
  StackItem,
} from '@patternfly/react-core';

import ExistingTLSCertificate from './components/ExistingTLSCertificate';
import NewTLSCertificate from './components/NewTLSCertificate';
import { TLS_CERT_SOURCE_EXISTING, TLS_CERT_SOURCE_NEW, TLSCertSourceType } from './constants';

type TLSCertificateSectionProps = {
  cluster?: string;
  namespace: string;
  onExistingCertificateChange: (namespace: string, configMapName: string) => void;
  onNewCertificateChange: (certificate: string) => void;
  onRequiredChange: (required: boolean) => void;
  onSourceChange: (source: TLSCertSourceType) => void;
  tlsCertConfigMapName?: null | string;
  tlsCertificate?: null | string;
  tlsCertificateRequired?: boolean;
  tlsCertProject?: null | string;
  tlsCertSource?: TLSCertSourceType;
};

const TLSCertificateSection: FC<TLSCertificateSectionProps> = ({
  cluster,
  namespace,
  onExistingCertificateChange,
  onNewCertificateChange,
  onRequiredChange,
  onSourceChange,
  tlsCertConfigMapName,
  tlsCertificate,
  tlsCertificateRequired,
  tlsCertProject,
  tlsCertSource,
}) => {
  const { t } = useKubevirtTranslation();

  const tlsRequired = !!tlsCertificateRequired;
  const useExisting = tlsCertSource === TLS_CERT_SOURCE_EXISTING;

  return (
    <FormGroup
      className="disk-source-form-group"
      fieldId="tls-certificate"
      label={t('TLS certificate')}
    >
      <Stack hasGutter>
        <StackItem
          component={
            <Checkbox
              onChange={(_event, checked) => {
                onRequiredChange(checked);
                if (checked) {
                  onSourceChange(TLS_CERT_SOURCE_EXISTING);
                }
              }}
              id="tls-certificate-required"
              isChecked={tlsRequired}
              label={t('TLS certificate required')}
            />
          }
        />
        {tlsRequired && (
          <StackItem
            component={
              <Stack hasGutter>
                <StackItem
                  component={
                    <Flex direction={{ default: 'row' }} gap={{ default: 'gapLg' }}>
                      <FlexItem>
                        <Radio
                          onChange={() => {
                            onSourceChange(TLS_CERT_SOURCE_EXISTING);
                            onNewCertificateChange('');
                          }}
                          id="tls-use-existing"
                          isChecked={useExisting}
                          label={t('Use existing')}
                          name="tls-cert-source"
                        />
                      </FlexItem>
                      <FlexItem>
                        <Radio
                          onChange={() => {
                            onSourceChange(TLS_CERT_SOURCE_NEW);
                            onExistingCertificateChange('', '');
                          }}
                          id="tls-add-new"
                          isChecked={!useExisting}
                          label={t('Add new')}
                          name="tls-cert-source"
                        />
                      </FlexItem>
                    </Flex>
                  }
                />
                {useExisting ? (
                  <StackItem
                    component={
                      <ExistingTLSCertificate
                        cluster={cluster}
                        namespace={namespace}
                        onChange={onExistingCertificateChange}
                        selectedConfigMapName={tlsCertConfigMapName}
                        selectedProject={tlsCertProject}
                      />
                    }
                  />
                ) : (
                  <StackItem
                    component={
                      <NewTLSCertificate
                        onChange={onNewCertificateChange}
                        tlsCertificate={tlsCertificate}
                      />
                    }
                  />
                )}
              </Stack>
            }
            style={{ marginInlineStart: 'var(--pf-t--global--spacer--md)' }}
          />
        )}
      </Stack>
    </FormGroup>
  );
};

export default TLSCertificateSection;
