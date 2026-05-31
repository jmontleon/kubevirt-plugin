import React, { FC } from 'react';
import { useLocation } from 'react-router-dom-v5-compat';

import { V1alpha1MigrationPolicy } from '@kubevirt-ui-ext/kubevirt-api/kubevirt';
import { Page } from '@patternfly/react-core';

import MigrationPolicyDetailsSection from './components/MigrationPolicyDetailsSection/MigrationPolicyDetailsSection';

import './MigrationPolicyDetailsPage.scss';

type MigrationPolicyDetailsPageProps = {
  obj: V1alpha1MigrationPolicy;
};

const MigrationPolicyDetailsPage: FC<MigrationPolicyDetailsPageProps> = ({ obj: mp }) => {
  const location = useLocation();
  return (
    <div className="migration-policy-details-page">
      <Page>
        <MigrationPolicyDetailsSection mp={mp} pathname={location?.pathname} />
      </Page>
    </div>
  );
};

export default MigrationPolicyDetailsPage;
