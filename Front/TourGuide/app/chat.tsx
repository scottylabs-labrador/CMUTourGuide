import React, { useState, useEffect } from 'react';
import {
  Animated,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Markdown from 'react-native-markdown-display';
import { Image } from 'expo-image';
import { Message } from '../types/chat';
import { useChatSession } from '../hooks/useChatSession';
import ScreenHeader from '../components/ScreenHeader';
import { Button, IconButton } from '../components/ui';
import { CMU_RED, COLORS } from '../constants/colors';
import { FONTS } from '../constants/typography';
import { SHADOWS } from '../constants/layout';
import { usePostHog } from 'posthog-react-native';
import { getBuilding } from '../services/buildingService';

// Shown in new chats with no building; each has an article in Back/src/knowledge/campus
const SAMPLE_QUESTIONS = ['What is Buggy?', 'Where can I eat on campus?', 'Where do campus tours start?'];

const DOT_STYLE = { width: 6, height: 6, borderRadius: 3, backgroundColor: CMU_RED, marginHorizontal: 2 };

function TypingDots() {
  const [dots] = useState(() => [0, 1, 2].map(() => new Animated.Value(0.3)));

  useEffect(() => {
    // Pulse each dot in turn, forever
    const pulse = (v: Animated.Value) => Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0.3, duration: 300, useNativeDriver: true }),
    ]);
    const loop = Animated.loop(Animated.stagger(150, dots.map(pulse)));
    loop.start();
    return () => loop.stop();
  }, [dots]);

  return (
    <View className="flex-row">
      {dots.map((opacity, i) => <Animated.View key={i} style={[DOT_STYLE, { opacity }]} />)}
    </View>
  );
}

export default function ChatScreen() {
  const { sessionId, imageUri, building_name, building_id } = useLocalSearchParams();
  const [inputText, setInputText] = useState('');
  const router = useRouter();
  const posthog = usePostHog();

  const { messages, isTyping, flatListRef, imageUriState, buildingIdState, sendMessage } = useChatSession({
    sessionId: sessionId ? String(sessionId) : undefined,
    imageUri: imageUri ? String(imageUri) : undefined,
    buildingName: building_name ? String(building_name) : undefined,
    buildingId: building_id ? String(building_id) : undefined,
  });

  const canSend = inputText.trim() !== '' && !isTyping;
  const showSamples = !sessionId && !buildingIdState && messages.length === 1;

  const send = async (text: string) => {
    posthog.capture('chat_message_sent', {
      building_id: building_id ? String(building_id) : null,
      building_name: building_name ? String(building_name) : null,
      message_length: text.length,
    });
    await sendMessage(text);
  };

  const handleSend = () => {
    if (!canSend) return;
    setInputText('');
    send(inputText.trim());
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View className={`my-1 px-4 ${item.isUser ? 'items-end' : 'items-start'}`}>
      <View
        className={`max-w-[80%] px-[10px] py-[10px] rounded-[20px] ${
          item.isUser ? 'bg-cmu-red rounded-br-[4px]' : 'bg-white rounded-bl-[4px]'
        }`}
        style={item.isUser ? undefined : SHADOWS.small}
      >
        {item.isUser ? (
          <Text className="font-serif text-[16px] text-white" style={{ lineHeight: 22 }}>
            {item.text}
          </Text>
        ) : (
          <Markdown
            style={{
              body: {
                fontFamily: FONTS.regular,
                fontSize: 16,
                lineHeight: 22,
                color: COLORS.textPrimary,
              },
              strong: {
                fontFamily: FONTS.bold,
                color: COLORS.textPrimary,
              },
            }}
          >
            {item.text}
          </Markdown>
        )}
        <Text
          className={`font-serif text-xs mt-1 ${
            item.isUser ? 'text-right' : 'text-muted'
          }`}
          style={item.isUser ? { color: 'rgba(255,255,255,0.7)' } : undefined}
        >
          {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );

  const renderImageMessage = () => {
    if (!imageUriState) return null;

    return (
      <View className="my-1 px-4 items-end">
        <View className="max-w-[250px] rounded-[20px] bg-cmu-red rounded-br-[4px] p-0 overflow-hidden">
          <Image
            source={{ uri: imageUriState }}
            style={{ width: 180, height: 250 }}
            contentFit="contain"
            transition={200}
          />
        </View>
      </View>
    );
  };

  const renderTypingIndicator = () => (
    <View className="my-1 px-4 items-start">
      <View className="max-w-[80%] px-[10px] py-[10px] rounded-[20px] bg-white rounded-bl-[4px]" style={SHADOWS.small}>
        <View className="flex-row items-center">
          <Text className="font-serif text-[#666] text-sm italic mr-2">Thinking</Text>
          <TypingDots />
        </View>
      </View>
    </View>
  );

  const renderSamples = () => (
    <View className="gap-3 px-4 pt-3">
      {SAMPLE_QUESTIONS.map((q) => (
        <Button key={q} label={q} variant="outline" className="bg-white" onPress={() => send(q)} />
      ))}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F8F9FA]" edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <ScreenHeader
          title={(buildingIdState && getBuilding(buildingIdState)?.title) || "Ask a Question"}
          onBack={() => router.back()}
          action={<IconButton icon="plus-lg" label="Scan another building" onPress={() => router.dismissTo("/camera")} />}
        />

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          className="flex-1"
          contentContainerStyle={{ paddingVertical: 16 }}
          ListHeaderComponent={renderImageMessage}
          ListFooterComponent={isTyping ? renderTypingIndicator() : showSamples ? renderSamples() : null}
        />

        {/* Input */}
        <View className="px-4 pt-3 pb-2 bg-white border-t border-[#e0e0e0]">
          <View className="flex-row items-end">
            <TextInput
              className="flex-1 border border-[#e0e0e0] rounded-[20px] px-4 py-3 mr-3 font-serif text-[16px]"
              style={{ maxHeight: 100 }}
              value={inputText}
              onChangeText={setInputText}
              placeholder={buildingIdState ? 'Ask about the building...' : 'Ask about campus...'}
              placeholderTextColor="#999"
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              className="w-11 h-11 rounded-[22px] justify-center items-center"
              style={{ backgroundColor: canSend ? CMU_RED : '#e0e0e0' }}
              onPress={handleSend}
              disabled={!canSend}
            >
              <Ionicons
                name="send"
                size={20}
                color={canSend ? 'white' : '#999'}
              />
            </TouchableOpacity>
          </View>
          <Text className="font-serif text-[11px] text-muted text-center mt-2">
            Don’t share personal information. Responses are AI-generated and may contain mistakes.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
