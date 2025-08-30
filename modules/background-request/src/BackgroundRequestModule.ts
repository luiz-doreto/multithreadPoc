import { NativeModule, requireNativeModule } from 'expo-modules-core';

import { BackgroundRequestModuleEvents } from './BackgroundRequest.types';

declare class BackgroundRequestModule extends NativeModule<BackgroundRequestModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<BackgroundRequestModule>(
  'BackgroundRequest',
);
