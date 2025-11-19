import type { Meta, StoryObj } from '@storybook/nextjs';
import { CustomSelect, SelectOption } from './CustomSelect';
import { fn } from 'storybook/test';
import React from 'react';
import { useForm, Controller } from 'react-hook-form';

const meta = {
  title: 'Example/CustomSelect',
  component: CustomSelect,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => {
      return React.createElement(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            maxWidth: '100%',
            padding: '16px',
            boxSizing: 'border-box',
          },
        },
        React.createElement(
          'div',
          {
            style: {
              width: '100%',
              maxWidth: '100%',
              display: 'flex',
              justifyContent: 'center',
              boxSizing: 'border-box',
            },
          },
          React.createElement(Story)
        )
      );
    },
  ],
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: 'object',
      description: '選択肢の配列（nameとvalueを持つ）',
    },
    placeholder: {
      control: 'text',
      description: 'プレースホルダーテキスト',
    },
    label: {
      control: 'text',
      description: 'ラベルテキスト',
    },
    disabled: {
      control: 'boolean',
      description: '無効化状態',
    },
    required: {
      control: 'boolean',
      description: '必須入力マーク',
    },
    name: {
      control: 'text',
      description: 'name属性（フォーム用）',
    },
    onValueChange: { action: 'value changed' },
  },
  args: {
    onValueChange: fn(),
  },
} satisfies Meta<typeof CustomSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions: SelectOption[] = [
  { name: '選択肢1', value: 'option1' },
  { name: '選択肢2', value: 'option2' },
  { name: '選択肢3', value: 'option3' },
  { name: '選択肢4', value: 'option4' },
  { name: '選択肢5', value: 'option5' },
];

// 基本のストーリー
export const Default: Story = {
  args: {
    options: defaultOptions,
    placeholder: '選択してください',
  },
};

// react-hook-formとの統合例用コンポーネント（Controller使用）
const ReactHookFormExample = () => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<{ select?: string }>({
    defaultValues: {
      select: '',
    },
  });

  const selectedValue = watch('select');

  const onSubmit = (data: { select?: string }) => {
    alert(`送信された値: ${JSON.stringify(data)}`);
  };

  return React.createElement(
    'form',
    {
      onSubmit: handleSubmit(onSubmit),
      style: {
        width: '300px',
        padding: '16px',
      },
    },
    React.createElement(
      Controller,
      {
        name: 'select',
        control: control,
        rules: { required: '選択は必須です' },
        render: ({ field }) =>
          React.createElement(CustomSelect, {
            options: defaultOptions,
            label: 'react-hook-form対応セレクト（Controller使用）',
            placeholder: '選択してください',
            name: field.name,
            value: field.value,
            onValueChange: field.onChange,
            required: true,
          }),
      }
    ),
    errors.select &&
      React.createElement(
        'p',
        {
          style: {
            marginTop: '8px',
            fontSize: '12px',
            color: '#ef4444',
          },
        },
        errors.select.message as string
      ),
    React.createElement(
      'p',
      {
        style: {
          marginTop: '16px',
          fontSize: '14px',
          color: '#666',
        },
      },
      `選択された値: ${selectedValue || 'なし'}`
    ),
    React.createElement(
      'button',
      {
        type: 'submit',
        style: {
          marginTop: '16px',
          padding: '8px 16px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
        },
      },
      '送信'
    )
  );
};

// react-hook-formとの統合例用コンポーネント（register使用）
const ReactHookFormWithRegisterExample = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<{ select?: string }>({
    defaultValues: {
      select: '',
    },
  });

  const selectedValue = watch('select');
  const { ref, ...registerProps } = register('select', {
    required: '選択は必須です',
  });

  const onSubmit = (data: { select?: string }) => {
    alert(`送信された値: ${JSON.stringify(data)}`);
  };

  return React.createElement(
    'form',
    {
      onSubmit: handleSubmit(onSubmit),
      style: {
        width: '300px',
        padding: '16px',
      },
    },
    React.createElement(CustomSelect, {
      options: defaultOptions,
      label: 'react-hook-form対応セレクト（register使用）',
      placeholder: '選択してください',
      name: registerProps.name,
      value: selectedValue,
      onValueChange: (value) => {
        setValue('select', value || '', { shouldValidate: true });
      },
      required: true,
      ref: ref,
    }),
    errors.select &&
      React.createElement(
        'p',
        {
          style: {
            marginTop: '8px',
            fontSize: '12px',
            color: '#ef4444',
          },
        },
        errors.select.message as string
      ),
    React.createElement(
      'p',
      {
        style: {
          marginTop: '16px',
          fontSize: '14px',
          color: '#666',
        },
      },
      `選択された値: ${selectedValue || 'なし'}`
    ),
    React.createElement(
      'button',
      {
        type: 'submit',
        style: {
          marginTop: '16px',
          padding: '8px 16px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px',
        },
      },
      '送信'
    )
  );
};

// react-hook-formとの統合例（Controller使用）
export const WithReactHookForm: Story = {
  args: {
    options: defaultOptions,
  },
  render: () => React.createElement(ReactHookFormExample),
};

// react-hook-formとの統合例（register使用）
export const WithReactHookFormRegister: Story = {
  args: {
    options: defaultOptions,
  },
  render: () => React.createElement(ReactHookFormWithRegisterExample),
};
