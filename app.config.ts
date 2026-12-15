import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const baseUrl = process.env.EXPO_BASE_URL || '';

  return {
    ...config,
    name: config.name ?? 'Vishwanath Pandey — Resume',
    slug: config.slug ?? 'resume-website',
    experiments: {
      ...(config.experiments ?? {}),
      ...(baseUrl ? { baseUrl } : {}),
    },
  };
};
