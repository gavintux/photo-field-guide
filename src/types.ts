export type CameraId =
  | 'z6iii'
  | 'z50'
  | 'zfc'
  | 'd7100'
  | '60d'
  | 'a6400'
  | 'iphone17pro'
  | 'iphone14max'
  | 'iphone13pro';

export type BrandName = 'Nikon' | 'Apple' | 'Canon' | 'Sony';

export type TabId = 'scenarios' | 'kelvin' | 'histogram' | 'poses' | 'cameras';

export interface CameraProfile {
  id: CameraId;
  brand: BrandName;
  deviceType: 'camera' | 'phone';
  name: string;
  shortName: string;
  sensor: string;
  cropFactor: number;
  mount: string;
  accentColor: string;
  badgeBg: string;
  isoSweetSpot: number;
  isoMaxUsable: number;
  hasIBIS: boolean;
  ibisNote: string;
  hasEyeAF: boolean;
  afSummary: string;
  customModes: string;
  quickMenuButton: string;
  strengths: string[];
  watchOuts: string[];
}

export type ScenarioCategory =
  | 'portrait'
  | 'landscape'
  | 'street'
  | 'night'
  | 'action'
  | 'food_macro';

export interface ScenarioCard {
  id: string;
  title: string;
  subtitle: string;
  category: ScenarioCategory;
  difficulty: '入門' | '進階' | '挑戰';
  tags: string[];
  mode: string;
  aperture: string;
  shutter: string;
  isoBase: string;
  metering: string;
  afMode: string;
  driveMode: string;
  kelvinRange: string;
  kelvinRecommended: number;
  wbPreset: string;
  wbTip: string;
  focalLengthFF: string;
  framingTips: string[];
  poseIds?: string[];
  stepByStep: string[];
  troubleshooting: { symptom: string; fix: string }[];
  cameraNotes: Record<CameraId, string>;
}

export type PoseCategory =
  | 'woman'
  | 'man'
  | 'couple'
  | 'family'
  | 'sitting'
  | 'walking';

export interface PoseCard {
  id: string;
  title: string;
  category: PoseCategory;
  diagramType:
    | 'angle45'
    | 'lookback'
    | 'leanWall'
    | 'cafeSit'
    | 'walkCandid'
    | 'handHair'
    | 'manPocket'
    | 'manCrossArms'
    | 'coupleForehead'
    | 'coupleWalk'
    | 'coupleBackHug'
    | 'familyTriangle'
    | 'lowFullBody'
    | 'windowSide';
  bestFor: string;
  focalLength: string;
  cameraHeight: string;
  sayToSubject: string;
  keyPoints: string[];
  avoid: string[];
}

export interface FramingRule {
  id: string;
  title: string;
  subtitle: string;
  diagramType:
    | 'thirds'
    | 'leadingLines'
    | 'frameInFrame'
    | 'cropJoints'
    | 'headroomLookroom'
    | 'lowAngle'
    | 'symmetry'
    | 'foregroundDepth';
  whenToUse: string;
  howToDo: string[];
  avoid: string;
}

export type FeatureCategory =
  | 'wb_exposure'
  | 'focus'
  | 'shooting_mode'
  | 'display_assist'
  | 'system';

export interface CameraFeatureStep {
  path: string;
  shortcut?: string;
  note?: string;
  supported: boolean;
}

export interface CameraFeature {
  id: string;
  title: string;
  englishTitle: string;
  category: FeatureCategory;
  whenNeeded: string;
  keywords: string[];
  cameras: Record<CameraId, CameraFeatureStep>;
}

export interface ChecklistItem {
  id: string;
  group: '出門前' | '開拍前歸零' | '夜拍與腳架';
  text: string;
  hint: string;
}
