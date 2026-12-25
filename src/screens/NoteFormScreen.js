import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  theme,
  common,
  DiaryButton,
  categories,
  noteColors,
} from '../ui';

export default function NoteFormScreen({
  note,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState(
    note ? note.title : ''
  );

  const [content, setContent] = useState(
    note ? note.content : ''
  );

  const [category, setCategory] = useState(
    note ? note.category : 'Cá nhân'
  );

  const [color, setColor] = useState(
    note ? note.color : noteColors[0]
  );

  function handleSave() {
    if (title.trim() === '') {
      Alert.alert(
        'Thiếu tiêu đề',
        'Vui lòng nhập tiêu đề ghi chú.'
      );

      return;
    }

    if (content.trim() === '') {
      Alert.alert(
        'Thiếu nội dung',
        'Vui lòng nhập nội dung ghi chú.'
      );

      return;
    }

    Keyboard.dismiss();

    onSave({
      title: title.trim(),
      content: content.trim(),
      category: category,
      color: color,
    });
  }

  return (
    <SafeAreaView style={common.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        <View style={common.page}>
          <View style={common.header}>
            <Pressable
              style={common.backButton}
              onPress={onCancel}
            >
              <Text style={common.backText}>
                ←
              </Text>
            </Pressable>

            <Text style={common.brand}>
              MY DIARY
            </Text>

            <Pressable
              style={styles.saveTop}
              onPress={handleSave}
            >
              <Text style={styles.saveTopText}>
                Lưu
              </Text>
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 35,
            }}
          >
            <Text style={common.heading}>
              {note
                ? 'Chỉnh sửa ghi chú'
                : 'Ghi chú mới'}
            </Text>

            <Text style={styles.subtitle}>
              Hôm nay bạn muốn viết điều gì?
            </Text>

            <Text style={common.label}>
              Chọn màu ghi chú
            </Text>

            <View style={styles.colorRow}>
              {noteColors.map((item, index) => (
                <Pressable
                  key={item}
                  accessibilityLabel={
                    'Màu ghi chú ' + (index + 1)
                  }
                  onPress={() => setColor(item)}
                  style={[
                    styles.colorButton,
                    {
                      backgroundColor: item,
                      borderColor:
                        color === item
                          ? theme.primary
                          : 'transparent',
                    },
                  ]}
                >
                  {color === item && (
                    <Text style={styles.check}>
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>

            <Text style={common.label}>
              Phân loại
            </Text>

            <View style={styles.categoryRow}>
              {categories.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.categoryButton,
                    category === item &&
                      styles.activeCategory,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      category === item &&
                        styles.activeCategoryText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View
              style={[
                styles.editor,
                { backgroundColor: color },
              ]}
            >
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Tiêu đề ghi chú..."
                placeholderTextColor="#8D829C"
                style={styles.titleInput}
                maxLength={100}
                multiline={true}
              />

              <View style={styles.line} />

              <TextInput
                value={content}
                onChangeText={setContent}
                placeholder="Viết những suy nghĩ của bạn tại đây..."
                placeholderTextColor="#8D829C"
                style={styles.contentInput}
                multiline={true}
                textAlignVertical="top"
              />

              <Text style={styles.counter}>
                {content.length} ký tự
              </Text>
            </View>

            <DiaryButton
              title={
                note
                  ? 'Lưu thay đổi'
                  : 'Lưu ghi chú'
              }
              onPress={handleSave}
            />

            <DiaryButton
              title="Hủy bỏ"
              color="#EEE8F5"
              textColor={theme.primary}
              onPress={onCancel}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  saveTop: {
    backgroundColor: theme.primary,
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 15,
  },

  saveTopText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  subtitle: {
    fontSize: 15,
    color: theme.muted,
    marginTop: 7,
    marginBottom: 25,
  },

  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
    marginBottom: 24,
  },

  colorButton: {
    width: 41,
    height: 41,
    borderRadius: 21,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  check: {
    fontSize: 21,
    fontWeight: '900',
    color: theme.dark,
  },

  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginBottom: 22,
  },

  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 20,
    backgroundColor: '#EEE8F5',
  },

  activeCategory: {
    backgroundColor: theme.primary,
  },

  categoryText: {
    color: '#62576F',
    fontSize: 14,
    fontWeight: '700',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  editor: {
    borderRadius: 25,
    padding: 20,
    marginBottom: 22,
    minHeight: 285,
  },

  titleInput: {
    fontSize: 23,
    fontWeight: '900',
    color: theme.dark,
    paddingVertical: 8,
  },

  line: {
    height: 1,
    backgroundColor: 'rgba(48,36,63,0.15)',
    marginVertical: 14,
  },

  contentInput: {
    fontSize: 17,
    color: '#40334F',
    minHeight: 165,
    lineHeight: 27,
    paddingVertical: 5,
  },

  counter: {
    color: '#62576F',
    fontSize: 13,
    textAlign: 'right',
    marginTop: 12,
  },
});
