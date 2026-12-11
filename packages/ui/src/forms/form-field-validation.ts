import type {
  FormFieldDefinition,
  FormFieldGroup,
} from "@okrenahealth/ui/types/form-definition";

type FormControlElement =
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function isFormControlElement(element: unknown): element is FormControlElement {
  return (
    element instanceof HTMLInputElement ||
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLSelectElement
  );
}

function describeFieldError(
  field: FormFieldDefinition,
  control: FormControlElement
): string {
  if (control.validity.valueMissing && field.requiredMessage) {
    return field.requiredMessage;
  }

  if (
    control.validity.tooShort &&
    "lengthMessage" in field &&
    field.lengthMessage
  ) {
    return field.lengthMessage;
  }

  if (
    (control.validity.typeMismatch || control.validity.patternMismatch) &&
    "formatMessage" in field &&
    field.formatMessage
  ) {
    return field.formatMessage;
  }

  return control.validationMessage;
}

/**
 * Checks each defined field against its control's constraints, such as
 * `required`, `type`, `minLength`, `maxLength` and `pattern`, and returns a message for every field
 * that fails, in the order the fields are defined. Forms that use it set
 * `noValidate`, so these messages appear beside each field instead of the
 * browser's own pop-ups. A select is checked through the hidden native select
 * that carries its value in the form, and a checkbox the same way. A required
 * checkbox group fails when none of its boxes is ticked.
 */
export function findFormFieldErrors(
  formElement: HTMLFormElement,
  fieldGroups: readonly FormFieldGroup[]
): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  for (const fieldGroup of fieldGroups) {
    for (const field of fieldGroup.fields) {
      if (field.kind === "checkboxGroup") {
        const hasChoice = Array.from(
          formElement.querySelectorAll<HTMLInputElement>(
            `input[type="checkbox"][name="${CSS.escape(field.name)}"]`
          )
        ).some((checkbox) => checkbox.checked);

        if (field.required && !hasChoice) {
          fieldErrors[field.name] =
            field.requiredMessage ?? "Choose at least one option.";
        }
        continue;
      }

      const control = formElement.elements.namedItem(field.name);

      if (isFormControlElement(control) && !control.validity.valid) {
        fieldErrors[field.name] = describeFieldError(field, control);
      }
    }
  }

  return fieldErrors;
}
