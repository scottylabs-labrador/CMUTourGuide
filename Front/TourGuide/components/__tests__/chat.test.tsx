import React from 'react';
import { beforeEach, expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import ChatScreen from '../../app/chat';

const GREETING = { id: '1', text: 'Hi', isUser: false, timestamp: new Date() };
const SAMPLES = ['What is Buggy?', 'Where can I eat on campus?', 'Where do campus tours start?'];
const mockSend = jest.fn();
let mockParams: Record<string, string>;
let mockSession: object;

jest.mock('expo-router', () => ({ useRouter: () => ({}), useLocalSearchParams: () => mockParams }));
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null })); // until chat uses ui/Icon
jest.mock('posthog-react-native', () => ({ usePostHog: () => ({ capture: jest.fn() }) }));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual<{ default: object }>('react-native-safe-area-context/jest/mock').default);
jest.mock('../../hooks/useChatSession', () => ({
  useChatSession: () => ({ isTyping: false, flatListRef: null, sendMessage: mockSend, ...mockSession }),
}));

const shownSamples = () => SAMPLES.filter((q) => screen.queryByRole('button', { name: q }));

beforeEach(() => {
  jest.clearAllMocks();
  mockParams = {};
  mockSession = { messages: [GREETING] };
});

test('a new general chat is about campus and offers sample questions', async () => {
  await render(<ChatScreen />);
  expect(screen.getByRole('header', { name: 'Ask a Question' })).toBeTruthy();
  expect(screen.getByPlaceholderText('Ask about campus...')).toBeTruthy();
  expect(shownSamples()).toEqual(SAMPLES);
});

test('tapping a sample sends it', async () => {
  await render(<ChatScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'What is Buggy?' }));
  expect(mockSend).toHaveBeenCalledWith('What is Buggy?');
});

test('a building chat asks about the building, with no samples', async () => {
  mockSession = { messages: [GREETING], buildingIdState: 'GHC' };
  await render(<ChatScreen />);
  expect(screen.getByPlaceholderText('Ask about the building...')).toBeTruthy();
  expect(shownSamples()).toEqual([]);
});

test('samples go away once the visitor asks something', async () => {
  mockSession = { messages: [GREETING, { ...GREETING, id: '2', text: 'Hello', isUser: true }], isTyping: true };
  await render(<ChatScreen />);
  expect(shownSamples()).toEqual([]);
});

test('samples never flash while an old chat loads', async () => {
  mockParams = { sessionId: 's1' };
  await render(<ChatScreen />);
  expect(shownSamples()).toEqual([]);
});
