import type { ReactNode } from 'react';
import SdkLanding, { typeScriptSdk } from '@site/src/components/SdkLanding';

export default function TypeScriptSdkPage(): ReactNode {
  return <SdkLanding sdk={typeScriptSdk} />;
}
