import React from 'react';
import { beforeEach, expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import HomeScreen from '../../app/(tabs)/index';

const mockRouter = { navigate: jest.fn(), push: jest.fn() };
const mockPicker = jest.fn((_: { visible: boolean }) => null);
const mockMap = jest.fn((_: { bottomInset: number }) => null);

jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(), ImpactFeedbackStyle: { Light: 'light' } }));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual<{ default: object }>('react-native-safe-area-context/jest/mock').default);
jest.mock('../../contexts/BuildingContext', () => ({
  useBuildings: () => ({ unlockedScannableCount: 3, totalScannableCount: 23, activeRouteId: null, setActiveRouteId: jest.fn() }),
}));
jest.mock('../CampusMap', () => ({ __esModule: true, default: (p: { bottomInset: number }) => mockMap(p) }));
jest.mock('../RoutePickerModal', () => ({ __esModule: true, default: (p: { visible: boolean }) => mockPicker(p) }));
jest.mock('../SummaryModal', () => ({ __esModule: true, default: () => null }));

beforeEach(() => { jest.clearAllMocks(); });

test('Home offers Routes and Ask a Question, and leaves Scan and Blogs to the tab bar', async () => {
  await render(<HomeScreen />);
  const names = screen.getAllByRole('button').map((b) => b.props.accessibilityLabel);
  expect(names).toEqual(['Open menu', 'Routes', 'Ask a Question']);
});

test('Ask a Question opens a general chat', async () => {
  await render(<HomeScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Ask a Question' }));
  expect(mockRouter.navigate).toHaveBeenCalledWith('/chat');
});

test('Routes opens the route picker', async () => {
  await render(<HomeScreen />);
  expect(mockPicker.mock.lastCall![0].visible).toBe(false);
  await fireEvent.press(screen.getByRole('button', { name: 'Routes' }));
  expect(mockPicker.mock.lastCall![0].visible).toBe(true);
});

test('progress is announced in words, and the map keeps its controls above the tab bar', async () => {
  await render(<HomeScreen />);
  expect(screen.getByLabelText('3 of 23 buildings found')).toBeTruthy();
  expect(mockMap.mock.lastCall![0].bottomInset).toBeGreaterThan(64);
});
