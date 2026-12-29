import React from 'react';
import { beforeEach, expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import TabBar from '../TabBar';

const mockRouter = { navigate: jest.fn() };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(), ImpactFeedbackStyle: { Light: 'light' } }));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual<{ default: object }>('react-native-safe-area-context/jest/mock').default);

const TABS = { index: 'Home', buildings: 'Buildings', blogs: 'Blogs', profile: 'Profile' };
const routes = Object.keys(TABS).map((name) => ({ key: name, name }));
const navigation = { emit: jest.fn(() => ({ defaultPrevented: false })), navigate: jest.fn() };

const renderBar = (index: number) => {
  const descriptors = Object.fromEntries(Object.entries(TABS).map(([key, title]) => [key, { options: { title } }]));
  const props = { state: { index, routes }, descriptors, navigation, insets: { top: 0, right: 0, bottom: 34, left: 0 } };
  return render(<TabBar {...(props as unknown as React.ComponentProps<typeof TabBar>)} />);
};

beforeEach(() => { jest.clearAllMocks(); });

test('shows the four tabs around Scan, in order', async () => {
  await renderBar(0);
  expect(screen.getAllByText(/./).map((t) => t.props.children)).toEqual(['Home', 'Buildings', 'Scan', 'Blogs', 'Profile']);
});

test('only the open tab is announced as selected', async () => {
  await renderBar(1);
  expect(screen.getByRole('tab', { selected: true, name: 'Buildings' })).toBeTruthy();
  expect(screen.getAllByRole('tab', { selected: false })).toHaveLength(3);
});

test('pressing another tab opens it, pressing the open one does not', async () => {
  await renderBar(0);
  await fireEvent.press(screen.getByRole('tab', { name: 'Blogs' }));
  expect(navigation.navigate).toHaveBeenCalledWith('blogs', undefined);
  await fireEvent.press(screen.getByRole('tab', { name: 'Home' }));
  expect(navigation.navigate).toHaveBeenCalledTimes(1);
  expect(navigation.emit).toHaveBeenCalledTimes(2);
});

test('Scan opens the full-screen camera', async () => {
  await renderBar(0);
  await fireEvent.press(screen.getByRole('button', { name: 'Scan a building' }));
  expect(mockRouter.navigate).toHaveBeenCalledWith('/camera');
});
