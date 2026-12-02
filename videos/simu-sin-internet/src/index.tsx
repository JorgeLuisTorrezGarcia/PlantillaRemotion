import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {MainComposition} from './MainComposition';
import timing from './timing.json';

const Root = () => <Composition id="SimuOffline" component={MainComposition}
  width={1920} height={1080} fps={30} durationInFrames={timing.frames} />;
registerRoot(Root);
