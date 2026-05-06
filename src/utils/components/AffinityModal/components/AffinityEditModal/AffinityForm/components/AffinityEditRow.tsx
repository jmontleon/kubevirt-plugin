import React, { FC, useRef, useState } from 'react';

import SelectToggle from '@kubevirt-utils/components/toggles/SelectToggle';
import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Operator } from '@openshift-console/dynamic-plugin-sdk-internal/lib/api/common-types';
import {
  Button,
  ButtonVariant,
  GridItem,
  MenuToggle,
  MenuToggleElement,
  Select,
  SelectList,
  SelectOption,
  TextInput,
  TextInputGroup,
  TextInputGroupMain,
  TextInputGroupUtilities,
} from '@patternfly/react-core';
import { MinusCircleIcon } from '@patternfly/react-icons';
import TimesIcon from '@patternfly/react-icons/dist/esm/icons/times-icon';

import { AffinityLabel } from '../../../../utils/types';

import './affinity-edit-row.scss';

type AffinityExpressionRowProps = {
  expression: AffinityLabel;
  onChange: (label: AffinityLabel) => void;
  onDelete: (id: any) => void;
  rowID?: string;
};

const AffinityExpressionRow: FC<AffinityExpressionRowProps> = ({
  expression,
  onChange,
  onDelete,
  rowID = 'affinity',
}) => {
  const { t } = useKubevirtTranslation();
  const { id, key, operator, values = [] } = expression;
  const enableValueField = operator !== Operator.Exists && operator !== Operator.DoesNotExist;
  const [isOperatorExpended, setIsOperatorExpended] = useState(false);
  const [isValuesExpanded, setIsValuesExpanded] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const textInputRef = useRef<HTMLInputElement>();

  const onSelectOperator = (
    _event: React.MouseEvent<Element, MouseEvent> | undefined,
    selection: string | number | undefined,
  ) => {
    onChange({ ...expression, operator: selection as string });
    setIsOperatorExpended(false);
  };

  const onSelectValues = (
    _event: React.MouseEvent<Element, MouseEvent> | undefined,
    selection: string | number | undefined,
  ) => {
    const selectionStr = String(selection);
    const isValueExist = values.some((item) => item === selectionStr);
    if (isValueExist) {
      onChange({ ...expression, values: values.filter((item) => item !== selectionStr) });
    } else {
      onChange({ ...expression, values: [...values, selectionStr] });
    }
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && inputValue.trim()) {
      event.preventDefault();
      const trimmed = inputValue.trim();
      if (!values.includes(trimmed)) {
        onChange({ ...expression, values: [...values, trimmed] });
      }
      setInputValue('');
    }
  };

  const onClearValues = () => {
    onChange({ ...expression, values: [] });
    setInputValue('');
  };

  return (
    <>
      <GridItem span={4}>
        <TextInput
          id={`${rowID}-${id}-key-input`}
          isRequired
          onChange={(_event, newKey) => onChange({ ...expression, key: newKey })}
          placeholder={t('key')}
          type="text"
          value={key}
        />
      </GridItem>
      <GridItem span={2}>
        <Select
          toggle={SelectToggle({
            isExpanded: isOperatorExpended,
            onClick: () => setIsOperatorExpended((prev) => !prev),
            selected: operator,
          })}
          id={`${rowID}-${id}-effect-select`}
          isOpen={isOperatorExpended}
          onOpenChange={(open) => setIsOperatorExpended(open)}
          onSelect={onSelectOperator}
          selected={operator}
        >
          <SelectList>
            {[Operator.Exists, Operator.DoesNotExist, Operator.In, Operator.NotIn].map(
              (operatorOption) => (
                <SelectOption key={operatorOption} value={operatorOption}>
                  {operatorOption}
                </SelectOption>
              ),
            )}
          </SelectList>
        </Select>
      </GridItem>
      <GridItem span={5}>
        <Select
          toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
            <MenuToggle
              isDisabled={!enableValueField}
              isExpanded={isValuesExpanded}
              onClick={() => setIsValuesExpanded((prev) => !prev)}
              ref={toggleRef}
              variant="typeahead"
            >
              <TextInputGroup isPlain>
                <TextInputGroupMain
                  aria-label={t('Enter value')}
                  autoComplete="off"
                  innerRef={textInputRef}
                  isExpanded={isValuesExpanded}
                  onChange={(_event, value) => setInputValue(value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={enableValueField ? t('Enter value') : ''}
                  value={inputValue}
                />
                {(enableValueField && values.length > 0) && (
                  <TextInputGroupUtilities>
                    <Button onClick={onClearValues} variant={ButtonVariant.plain}>
                      <TimesIcon />
                    </Button>
                  </TextInputGroupUtilities>
                )}
              </TextInputGroup>
            </MenuToggle>
          )}
          className="affinity-edit-row__values-chips"
          isOpen={isValuesExpanded}
          onOpenChange={(open) => setIsValuesExpanded(open)}
          onSelect={onSelectValues}
          selected={enableValueField ? values : []}
        >
          <SelectList>
            {values?.map((option) => (
              <SelectOption
                hasCheckbox
                isDisabled={false}
                isSelected={values.includes(option)}
                key={option}
                value={option}
              >
                {option}
              </SelectOption>
            ))}
          </SelectList>
        </Select>
      </GridItem>
      <GridItem span={1}>
        <Button
          id={`${rowID}-${id}-delete-btn`}
          onClick={() => onDelete(id)}
          variant={ButtonVariant.plain}
        >
          <MinusCircleIcon />
        </Button>
      </GridItem>
    </>
  );
};

export default AffinityExpressionRow;
