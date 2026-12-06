import type { ReactNode } from 'react';
import SdkLanding, { dotNetSdk } from '@site/src/components/SdkLanding';

export default function DotNetSdkPage(): ReactNode {
  return <SdkLanding sdk={dotNetSdk} />;
}
