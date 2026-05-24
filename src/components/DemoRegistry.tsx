import { UseTransitionDemo } from '../demos/UseTransitionDemo';
import { UseOptimisticDemo } from '../demos/UseOptimisticDemo';
import { UseActionStateDemo } from '../demos/UseActionStateDemo';
import { UseFormStatusDemo } from '../demos/UseFormStatusDemo';
import { UseHookDemo } from '../demos/UseHookDemo';
import { SuspenseStreamingDemo } from '../demos/SuspenseStreamingDemo';
import { GenericsDemo } from '../demos/GenericsDemo';
import { DiscriminatedUnionsDemo } from '../demos/DiscriminatedUnionsDemo';
import { SatisfiesDemo } from '../demos/SatisfiesDemo';
import { TemplateLiteralTypesDemo } from '../demos/TemplateLiteralTypesDemo';
import { ThemeDirectiveDemo } from '../demos/ThemeDirectiveDemo';
import { DarkModeDemo } from '../demos/DarkModeDemo';
import { DynamicVariantsDemo } from '../demos/DynamicVariantsDemo';
import { CompoundComponentsDemo } from '../demos/CompoundComponentsDemo';
import { ErrorBoundariesDemo } from '../demos/ErrorBoundariesDemo';

type DemoComponent = React.ComponentType;

export const demoRegistry: Record<string, DemoComponent> = {
  'use-transition': UseTransitionDemo,
  'use-optimistic': UseOptimisticDemo,
  'use-action-state': UseActionStateDemo,
  'use-form-status': UseFormStatusDemo,
  'use-hook': UseHookDemo,
  'suspense-streaming': SuspenseStreamingDemo,
  'generics-jsx': GenericsDemo,
  'discriminated-unions': DiscriminatedUnionsDemo,
  'satisfies-operator': SatisfiesDemo,
  'template-literal-types': TemplateLiteralTypesDemo,
  'theme-directive': ThemeDirectiveDemo,
  'dark-mode': DarkModeDemo,
  'dynamic-variants': DynamicVariantsDemo,
  'compound-components': CompoundComponentsDemo,
  'error-boundaries': ErrorBoundariesDemo,
};
