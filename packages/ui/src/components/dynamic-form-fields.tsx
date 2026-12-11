"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@okrenahealth/ui/primitives/field";
import { Checkbox } from "@okrenahealth/ui/primitives/checkbox";
import { Input } from "@okrenahealth/ui/primitives/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@okrenahealth/ui/primitives/select";
import { Textarea } from "@okrenahealth/ui/primitives/textarea";
import type {
  CheckboxFormFieldDefinition,
  CheckboxGroupFormFieldDefinition,
  FormFieldDefinition,
  FormFieldGroup,
} from "@okrenahealth/ui/types/form-definition";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** Identifier of a field's visible control, used by its label, messages and focus. */
export function createFormFieldIdentifier(
  identifierPrefix: string,
  fieldName: string
): string {
  return `${identifierPrefix}-${fieldName}`;
}

interface DynamicFormFieldsProperties {
  /** Prefix for control identifiers; unique on the page. */
  identifierPrefix: string;
  fieldGroups: readonly FormFieldGroup[];
  /**
   * Values to place in fields before the visitor starts, keyed by field name.
   * A checkbox group takes its ticked values separated by commas; a single
   * checkbox is ticked by `"yes"`.
   */
  defaultValues?: Readonly<Record<string, string>>;
  /** Messages shown beside rejected fields, keyed by field name. */
  fieldErrors?: Readonly<Record<string, string>>;
  disabled?: boolean;
  /** Colour of the group legends. */
  legendTone?: "default" | "accent";
  /** Called when the visitor changes a field, for example to clear its message. */
  onFieldChange?: (fieldName: string) => void;
}

/** The identifiers that describe a control: its guidance, then its error. */
function describedByIdentifiers(
  controlIdentifier: string,
  hasDescription: boolean,
  hasError: boolean
): string | undefined {
  return (
    [
      hasDescription ? `${controlIdentifier}-description` : null,
      hasError ? `${controlIdentifier}-error` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

const CHOICE_ROW_CLASSES =
  "flex min-h-11 cursor-pointer items-center gap-3 text-small leading-snug text-foreground has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60";

/** A group of checkboxes inside its own fieldset, the field label as legend. */
function CheckboxGroupFormField({
  field,
  controlIdentifier,
  defaultValue,
  errorMessage,
  disabled,
  onFieldChange,
}: {
  field: CheckboxGroupFormFieldDefinition;
  controlIdentifier: string;
  defaultValue?: string;
  errorMessage?: string;
  disabled: boolean;
  onFieldChange?: (fieldName: string) => void;
}) {
  const defaultSelection = new Set(defaultValue ? defaultValue.split(",") : []);

  return (
    <FieldSet
      id={controlIdentifier}
      tabIndex={-1}
      aria-describedby={describedByIdentifiers(
        controlIdentifier,
        Boolean(field.description),
        Boolean(errorMessage)
      )}
      aria-invalid={errorMessage ? true : undefined}
      className="gap-2 outline-none sm:col-span-2"
    >
      <FieldLegend variant="label" className="mb-0">
        {field.label}
        {field.required && (
          <span aria-hidden="true" className="ml-0.5 text-destructive">
            *
          </span>
        )}
      </FieldLegend>
      {field.description && (
        <FieldDescription id={`${controlIdentifier}-description`}>
          {field.description}
        </FieldDescription>
      )}
      <div
        className={cn(
          "grid gap-x-6",
          field.columns === 2 && "sm:grid-cols-2",
          field.columns === 3 && "grid-cols-2 sm:grid-cols-3"
        )}
      >
        {field.options.map((option) => {
          const optionIdentifier = `${controlIdentifier}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionIdentifier}
              className={CHOICE_ROW_CLASSES}
            >
              <Checkbox
                id={optionIdentifier}
                name={field.name}
                value={option.value}
                disabled={disabled}
                defaultChecked={defaultSelection.has(option.value)}
                aria-invalid={errorMessage ? true : undefined}
                onCheckedChange={() => onFieldChange?.(field.name)}
              />
              {option.label}
            </label>
          );
        })}
      </div>
      {errorMessage && (
        <FieldError id={`${controlIdentifier}-error`}>
          {errorMessage}
        </FieldError>
      )}
    </FieldSet>
  );
}

/** One checkbox with its label beside it, such as agreeing to updates. */
function CheckboxFormField({
  field,
  controlIdentifier,
  defaultValue,
  errorMessage,
  disabled,
  onFieldChange,
}: {
  field: CheckboxFormFieldDefinition;
  controlIdentifier: string;
  defaultValue?: string;
  errorMessage?: string;
  disabled: boolean;
  onFieldChange?: (fieldName: string) => void;
}) {
  return (
    <Field
      data-invalid={errorMessage ? true : undefined}
      // Ruled above and below, as Figma sets the consent line apart.
      className="gap-1 border-y border-edge-strong py-2 sm:col-span-2"
    >
      <label htmlFor={controlIdentifier} className={CHOICE_ROW_CLASSES}>
        <Checkbox
          id={controlIdentifier}
          name={field.name}
          value="yes"
          required={field.required}
          disabled={disabled}
          defaultChecked={defaultValue === "yes"}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={describedByIdentifiers(
            controlIdentifier,
            Boolean(field.description),
            Boolean(errorMessage)
          )}
          onCheckedChange={() => onFieldChange?.(field.name)}
        />
        {/* A lone tick box is a consent line: smaller and quieter, as in Figma. */}
        <span className="text-xs text-muted-foreground">
          {field.label}
          {field.required && (
            <span aria-hidden="true" className="ml-0.5 text-destructive">
              *
            </span>
          )}
        </span>
      </label>
      {field.description && (
        <FieldDescription
          id={`${controlIdentifier}-description`}
          className="pl-8"
        >
          {field.description}
        </FieldDescription>
      )}
      {errorMessage && (
        <FieldError id={`${controlIdentifier}-error`} className="pl-8">
          {errorMessage}
        </FieldError>
      )}
    </Field>
  );
}

function DynamicFormField({
  field,
  controlIdentifier,
  defaultValue,
  errorMessage,
  disabled,
  onFieldChange,
}: {
  field: FormFieldDefinition;
  controlIdentifier: string;
  defaultValue?: string;
  errorMessage?: string;
  disabled: boolean;
  onFieldChange?: (fieldName: string) => void;
}) {
  if (field.kind === "checkboxGroup") {
    return (
      <CheckboxGroupFormField
        field={field}
        controlIdentifier={controlIdentifier}
        defaultValue={defaultValue}
        errorMessage={errorMessage}
        disabled={disabled}
        onFieldChange={onFieldChange}
      />
    );
  }
  if (field.kind === "checkbox") {
    return (
      <CheckboxFormField
        field={field}
        controlIdentifier={controlIdentifier}
        defaultValue={defaultValue}
        errorMessage={errorMessage}
        disabled={disabled}
        onFieldChange={onFieldChange}
      />
    );
  }
  const descriptionIdentifier = `${controlIdentifier}-description`;
  const errorIdentifier = `${controlIdentifier}-error`;
  const describedBy =
    [
      field.description ? descriptionIdentifier : null,
      errorMessage ? errorIdentifier : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const isInvalid = errorMessage ? true : undefined;

  function reportChange() {
    onFieldChange?.(field.name);
  }

  return (
    <Field
      data-invalid={isInvalid}
      className={cn(
        "gap-2",
        field.width === "half" ? "sm:col-span-1" : "sm:col-span-2"
      )}
    >
      <FieldLabel htmlFor={controlIdentifier}>
        {field.label}
        {/* Hidden from screen readers: the control itself is announced as required. */}
        {field.required && (
          <span aria-hidden="true" className="-ml-1 text-destructive">
            *
          </span>
        )}
      </FieldLabel>
      {field.description && (
        <FieldDescription id={descriptionIdentifier}>
          {field.description}
        </FieldDescription>
      )}
      {field.kind === "select" ? (
        <Select
          name={field.name}
          required={field.required}
          disabled={disabled}
          defaultValue={defaultValue || undefined}
          onValueChange={reportChange}
        >
          <SelectTrigger
            id={controlIdentifier}
            aria-required={field.required || undefined}
            aria-invalid={isInvalid}
            aria-describedby={describedBy}
            controlSize="large"
          >
            <SelectValue placeholder={field.placeholder} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : field.kind === "textarea" ? (
        <Textarea
          id={controlIdentifier}
          name={field.name}
          defaultValue={defaultValue}
          placeholder={field.placeholder}
          required={field.required}
          maxLength={field.maxLength}
          aria-invalid={isInvalid}
          aria-describedby={describedBy}
          rows={field.rows ?? 5}
          onChange={reportChange}
        />
      ) : (
        <Input
          id={controlIdentifier}
          name={field.name}
          type={field.kind}
          autoComplete={field.autoComplete}
          defaultValue={defaultValue}
          placeholder={field.placeholder}
          required={field.required}
          minLength={field.minLength}
          maxLength={field.maxLength}
          pattern={field.pattern}
          aria-invalid={isInvalid}
          aria-describedby={describedBy}
          controlSize="large"
          onChange={reportChange}
        />
      )}
      {errorMessage && (
        <FieldError id={errorIdentifier}>{errorMessage}</FieldError>
      )}
    </Field>
  );
}

/**
 * Renders form fields from a definition: one fieldset per group, with a
 * visible legend when the group has one, and for each field a persistent label, optional guidance, the
 * matching shared control and its error message. The surrounding form owns
 * submission, validation and focus.
 */
export function DynamicFormFields({
  identifierPrefix,
  fieldGroups,
  defaultValues = {},
  fieldErrors = {},
  disabled = false,
  legendTone = "default",
  onFieldChange,
}: DynamicFormFieldsProperties) {
  return (
    <>
      {fieldGroups.map((fieldGroup) => (
        <FieldSet
          key={
            fieldGroup.legend ??
            fieldGroup.fields.map((field) => field.name).join(" ")
          }
          disabled={disabled}
          className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2"
        >
          {fieldGroup.legend && (
            <FieldLegend
              tone={legendTone}
              className="float-left mb-1 w-full sm:col-span-2"
            >
              {fieldGroup.legend}
            </FieldLegend>
          )}
          {fieldGroup.fields.map((field) => (
            <DynamicFormField
              key={field.name}
              field={field}
              controlIdentifier={createFormFieldIdentifier(
                identifierPrefix,
                field.name
              )}
              defaultValue={defaultValues[field.name]}
              errorMessage={fieldErrors[field.name]}
              disabled={disabled}
              onFieldChange={onFieldChange}
            />
          ))}
        </FieldSet>
      ))}
    </>
  );
}
