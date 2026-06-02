---
name: solid-form
description: Solid form management with createForm, form.Field, form.handleSubmit
framework: solid
---

# Solid Form (`@tanstack/solid-form`)

TanStack Form provides type-safe form state management for Solid.

## Setup

```bash
bun add @tanstack/solid-form
```

## Basic Usage

```tsx
import { createForm } from '@tanstack/solid-form'

function App() {
  const form = createForm(() => ({
    defaultValues: {
      fullName: '',
    },
    onSubmit: async ({ value }) => {
      console.log(value)
    },
  }))

  return (
    <div>
      <h1>Simple Form Example</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div>
          <form.Field
            name="fullName"
            children={(field) => (
              <input
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
              />
            )}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
```

## createForm API

`createForm` accepts a function that returns form options:

```tsx
const form = createForm(() => ({
  defaultValues: { /* initial values */ },
  onSubmit: async ({ value, formApi }) => { /* submit handler */ },
  onSubmitInvalid: async ({ value, formApi }) => { /* invalid handler */ },
}))
```

### Options

- **defaultValues** - Initial form values object
- **onSubmit** - Async handler when form is valid
- **onSubmitInvalid** - Handler when validation fails

## form.Field

The Field component provides per-field state and handlers:

```tsx
<form.Field
  name="fieldName"
  children={(field) => (
    <>
      <input
        value={field().state.value}
        onInput={(e) => field().handleChange(e.target.value)}
        onBlur={field().handleBlur}
      />
      {field().state.errors.map((err) => (
        <div>{err}</div>
      ))}
    </>
  )}
/>
```

### field() accessors

- **field().state.value** - Current field value
- **field().state.errors** - Array of error messages
- **field().state.meta.touched** - Boolean if field was touched
- **field().state.meta.dirty** - Boolean if field was modified
- **field().name** - Field name string

### field() handlers

- **field().handleChange(value)** - Update field value
- **field().handleBlur()** - Mark field as touched
- **field().setValue(value, { touch?: boolean })** - Set value with options

## Form API Methods

- **form.handleSubmit()** - Trigger form submission
- **form.reset()** - Reset form to defaultValues
- **form.resetField(name)** - Reset specific field
- **form.setFieldValue(name, value)** - Set field value directly
- **form.getFieldValue(name)** - Get field value
- **form.setFieldsValue(values)** - Set multiple values
- **form.validate()** - Trigger full form validation
- **form.validateField(name)** - Validate specific field

## Validation

Combine with Zod or custom validators:

```tsx
import { createForm } from '@tanstack/solid-form'
import { z } from 'zod'

const form = createForm(() => ({
  defaultValues: { email: '' },
  validators: {
    onSubmit: ({ value }) => {
      const schema = z.object({
        email: z.string().email(),
      })
      const result = schema.safeParse(value)
      if (!result.success) {
        return result.error.flatten()
      }
    },
  },
}))
```

## Common Patterns

### Without form element

Access form values directly without a `<form>` element:

```tsx
const form = createForm(() => ({
  defaultValues: { query: '' },
}))

<input
  value={form.getFieldValue('query')}
  onInput={(e) => form.setFieldValue('query', e.target.value)}
/>

<button onClick={() => console.log(form.getValues())}>
  Search
</button>
```

## form.Subscribe

Subscribe to form state changes for reactive UI updates:

```tsx
<form.Subscribe
  selector={(state) => ({
    canSubmit: state.canSubmit,
    isSubmitting: state.isSubmitting,
    isValid: state.isValid,
  })}
  children={(state) => {
    return (
      <button
        type="submit"
        disabled={!state().canSubmit || state().isSubmitting}
      >
        {state().isSubmitting ? '提交中...' : '提交'}
      </button>
    )
  }}
/>
```

### Selector Options

- **state.canSubmit** - Boolean if form can be submitted
- **state.isSubmitting** - Boolean if form is currently submitting
- **state.isValid** - Boolean if form is valid
- **state.isDirty** - Boolean if form has been modified
- **state.errors** - Array of all field errors
- **state.options** - Form options
- **state.values** - Current form values