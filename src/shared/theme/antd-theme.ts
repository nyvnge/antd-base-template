import { theme as antdTheme, type ThemeConfig } from 'antd';
import { tokens } from './tokens';

const base: Omit<ThemeConfig, 'algorithm' | 'token'> = {
  cssVar: {},
  hashed: false,
  components: {
    Button: {
      controlHeight: 32,
    },
    Input: {
      controlHeight: 32,
    },
    Menu: {
      itemHeight: 36,
      itemMarginBlock: 2,
      subMenuItemBg: 'transparent',
      collapsedWidth: 0,
    },
  },
};

const sharedToken: ThemeConfig['token'] = {
  borderRadius: tokens.borderRadius,
  fontFamily: tokens.fontFamily,
  fontFamilyCode: tokens.fontFamilyMono,
};

export const lightTheme: ThemeConfig = {
  ...base,
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    ...sharedToken,
    colorPrimary: tokens.colorPrimary,
    colorInfo: tokens.colorInfo,
  },
};

export const darkTheme: ThemeConfig = {
  ...base,
  algorithm: antdTheme.darkAlgorithm,
  token: {
    ...sharedToken,
    colorPrimary: tokens.colorPrimaryDark,
    colorInfo: tokens.colorPrimaryDark,
  },
};