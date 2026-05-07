import React, { FC, useRef, useState } from 'react';

import { useKubevirtTranslation } from '@kubevirt-utils/hooks/useKubevirtTranslation';
import { Operator } from '@openshift-console/dynamic-plugin-sdk-internal/lib/api/common-types';
import {
  Button,
  ButtonVariant,
  GridItem,
  Label,
  LabelGroup,
  MenuToggle,
  MenuToggleElement,
  Select,
  SelectList,
  SelectOption,
  TextInput,
  TextInputGroup,
  TextInputGroupMain,
} from '@patternfly/react-core';
import { MinusCircleIcon } from '@patternfly/react-icons';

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

  const onSelectOperator = (event, selection) => {
    onChange({ ...expression, operator: selection });
    setIsOperatorExpended(false);
  };

  const onSelectValues = (event, selection) => {
    const isValueExist = values.some((item) => item === selection);
    if (isValueExist) {
      onChange({ ...expression, values: values.filter((item) => item !== selection) });
    } else {
      onChange({ ...expression, values: [...values, selection] });
    }
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && inputValue.trim()) {
      event.preventDefault();
      if (!values.includes(inputValue.trim())) {
        onChange({ ...expression, values: [...values, inputValue.trim()] });
      }
      setInputValue('');
    }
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
          toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
            <MenuToggle
              id={`${rowID}-${id}-effect-select`}
              isExpanded={isOperatorExpended}
              onClick={() => setIsOperatorExpended((prev) => !prev)}
              ref={toggleRef}
            >
              {operator}
            </MenuToggle>
          )}
          isOpen={isOperatorExpended}
          onOpenChange={setIsOperatorExpended}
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
              className="affinity-edit-row__values-chips"
              isDisabled={!enableValueField}
              isExpanded={isValuesExpanded}
              isFullWidth
              onClick={() => setIsValuesExpanded((prev) => !prev)}
              ref={toggleRef}
              variant="typeahead"
            >
              <TextInputGroup>
                <TextInputGroupMain
                  innerRef={textInputRef}
                  onChange={(_event, val) => setInputValue(val)}
                  onClick={() => setIsValuesExpanded(true)}
                  onKeyDown={onInputKeyDown}
                  placeholder={enableValueField ? t('Enter value') : ''}
                  value={inputValue}
                >
                  {enableValueField && (
                    <LabelGroup>
                      {values.map((val) => (
                        <Label
                          onClose={() =>
                            onChange({
                              ...expression,
                              values: values.filter((v) => v !== val),
                            })
                          }
                          key={val}
                        >
                          {val}
                        </Label>
                      ))}
                    </LabelGroup>
                  )}
                </TextInputGroupMain>
              </TextInputGroup>
            </MenuToggle>
          )}
          isOpen={isValuesExpanded}
          onOpenChange={setIsValuesExpanded}
          onSelect={onSelectValues}
          selected={enableValueField ? values : []}
        >
          <SelectList>
            {values?.map((option) => (
              <SelectOption key={option} value={option}>
                {option}
              </SelectOption>
            ))}
          </SelectList>
        </Select>
      </GridItem>
      <GridItem span={1}>
        <Button
          icon={<MinusCircleIcon />}
          id={`${rowID}-${id}-delete-btn`}
          onClick={() => onDelete(id)}
          variant={ButtonVariant.plain}
        />
      </GridItem>
    </>
  );
};

export default AffinityExpressionRow;
