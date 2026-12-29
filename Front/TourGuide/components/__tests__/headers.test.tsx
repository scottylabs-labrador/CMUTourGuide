import React from 'react';
import { beforeEach, expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Linking } from 'react-native';
import AppHeader from '../AppHeader';
import ScreenHeader from '../ScreenHeader';
import { IconButton } from '../ui';
import MenuScreen from '../../app/menu';
import { ACCESSIBILITY_URL, LEGAL_URL, PRIVACY_POLICY_URL } from '../../constants/links';

const mockRouter = { navigate: jest.fn(), replace: jest.fn(), back: jest.fn() };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null })); // until FeedbackModal uses ui/Icon
jest.mock('posthog-react-native', () => ({ usePostHog: () => ({ capture: jest.fn() }) }));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual<{ default: object }>('react-native-safe-area-context/jest/mock').default);

const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

beforeEach(() => { jest.clearAllMocks(); });

test('the main header names the screen and opens the menu', async () => {
  await render(<AppHeader title="Buildings" />);
  expect(screen.getByRole('header', { name: 'Buildings' })).toBeTruthy();
  expect(screen.getByRole('image', { name: 'Carnegie Mellon University' })).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Open menu' }));
  expect(mockRouter.navigate).toHaveBeenCalledWith('/menu');
});

test('the back header goes back and shows its action', async () => {
  const onBack = jest.fn();
  const onScan = jest.fn();
  await render(
    <ScreenHeader title="Wean Hall" onBack={onBack} action={<IconButton icon="plus-lg" label="Scan another building" onPress={onScan} />} />,
  );
  expect(screen.getByRole('header', { name: 'Wean Hall' })).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Scan another building' }));
  expect(onBack).toHaveBeenCalledTimes(1);
  expect(onScan).toHaveBeenCalledTimes(1);
});

test('the menu closes, and About replaces it so back returns to the app', async () => {
  await render(<MenuScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Close menu' }));
  expect(mockRouter.back).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByRole('button', { name: 'About' }));
  expect(mockRouter.replace).toHaveBeenCalledWith('/info');
});

test('Feedback opens the form over the menu', async () => {
  await render(<MenuScreen />);
  expect(screen.queryByPlaceholderText(/./)).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Feedback' }));
  expect(screen.getByPlaceholderText(/./)).toBeTruthy();
});

test.each([
  ['Privacy Policy', PRIVACY_POLICY_URL],
  ['Legal', LEGAL_URL],
  ['Accessibility', ACCESSIBILITY_URL],
])('%s is a link that opens in the browser', async (name, url) => {
  await render(<MenuScreen />);
  await fireEvent.press(screen.getByRole('link', { name }));
  expect(openURL).toHaveBeenCalledWith(url);
});
