import React from 'react';
import { expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button, Card, Icon, Text } from '..';

test('titles are announced as headings, body text is not', async () => {
  await render(<><Text variant="title">Campus Map</Text><Text>Pick a route.</Text></>);
  expect(screen.getByRole('header', { name: 'Campus Map' })).toBeTruthy();
  expect(screen.queryByRole('header', { name: 'Pick a route.' })).toBeNull();
});

test('a button is announced by its label and fires onPress', async () => {
  const onPress = jest.fn();
  await render(<Button label="Scan Building" icon="camera-fill" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Scan Building' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('a disabled button says so and ignores presses', async () => {
  const onPress = jest.fn();
  await render(<Button label="Send Feedback" disabled onPress={onPress} />);
  const button = screen.getByRole('button', { name: 'Send Feedback', disabled: true });
  await fireEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
});

test('a button that leaves the app can be announced as a link', async () => {
  await render(<Button label="Read the Privacy Policy" variant="arrow" accessibilityRole="link" />);
  expect(screen.getByRole('link', { name: 'Read the Privacy Policy' })).toBeTruthy();
});

test('a card is only a button when it can be pressed', async () => {
  const onPress = jest.fn();
  await render(
    <>
      <Card><Text>Static</Text></Card>
      <Card onPress={onPress} accessibilityLabel="Wean Hall, locked"><Text>Wean Hall</Text></Card>
    </>,
  );
  expect(screen.getAllByRole('button')).toHaveLength(1);
  await fireEvent.press(screen.getByRole('button', { name: 'Wean Hall, locked' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('icons are hidden from screen readers unless labeled', async () => {
  await render(<><Icon name="lock-fill" /><Icon name="check-circle-fill" label="Visited" /></>);
  expect(screen.getAllByRole('image')).toHaveLength(1);
  expect(screen.getByRole('image', { name: 'Visited' })).toBeTruthy();
});
