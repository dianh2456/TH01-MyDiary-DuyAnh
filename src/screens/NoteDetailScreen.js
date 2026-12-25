import React from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  theme,
  common,
  DiaryButton,
  formatDate,
  formatTime,
} from '../ui';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete,
  onPin,
}) {
  return (
    <SafeAreaView style={common.container}>
      <View style={common.page}>
        <View style={common.header}>
          <Pressable
            style={common.backButton}
            onPress={onBack}
          >
            <Text style={common.backText}>
              ←
            </Text>
          </Pressable>

          <Text style={common.brand}>
            MY DIARY
          </Text>

          <Pressable
            style={common.backButton}
            onPress={onPin}
            accessibilityLabel={
              note.pinned
                ? 'Bỏ ghim'
                : 'Ghim ghi chú'
            }
          >
            <Text style={styles.pin}>
              {note.pinned ? '📌' : '☆'}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 30,
          }}
        >
          <View
            style={[
              styles.detailCard,
              {
                backgroundColor: note.color,
              },
            ]}
          >
            <View style={styles.categoryBox}>
              <Text style={styles.category}>
                {note.category}
              </Text>
            </View>

            <Text
              selectable
              style={styles.title}
            >
              {note.title}
            </Text>

            <Text style={styles.date}>
              {formatDate(note.updatedAt)}
              {'  •  '}
              {formatTime(note.updatedAt)}
            </Text>

            <View style={styles.line} />

            <Text
              selectable
              style={styles.content}
            >
              {note.content}
            </Text>
          </View>

          <View style={styles.information}>
            <Text style={styles.infoLabel}>
              THÔNG TIN GHI CHÚ
            </Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                Ngày tạo
              </Text>

              <Text style={styles.infoValue}>
                {formatDate(note.createdAt)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                Số ký tự
              </Text>

              <Text style={styles.infoValue}>
                {note.content.length}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                Trạng thái
              </Text>

              <Text style={styles.infoValue}>
                {note.pinned
                  ? 'Đã ghim'
                  : 'Bình thường'}
              </Text>
            </View>
          </View>

          <DiaryButton
            title="✎  Chỉnh sửa ghi chú"
            onPress={onEdit}
          />

          <DiaryButton
            title="Xóa ghi chú"
            color="#FCE1E6"
            textColor="#B52C4D"
            onPress={onDelete}
          />

          <DiaryButton
            title="Quay về danh sách"
            color="#EEE8F5"
            textColor={theme.primary}
            onPress={onBack}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pin: {
    fontSize: 23,
    color: theme.primary,
  },

  detailCard: {
    borderRadius: 28,
    padding: 24,
    minHeight: 290,
    marginBottom: 20,
  },

  categoryBox: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.65)',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 18,
    marginBottom: 20,
  },

  category: {
    fontSize: 13,
    fontWeight: '800',
    color: '#59466F',
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: theme.dark,
    lineHeight: 36,
  },

  date: {
    marginTop: 12,
    fontSize: 14,
    color: '#62576F',
  },

  line: {
    height: 1,
    backgroundColor: 'rgba(48,36,63,0.16)',
    marginVertical: 22,
  },

  content: {
    fontSize: 18,
    lineHeight: 30,
    color: '#40334F',
  },

  information: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    marginBottom: 20,
  },

  infoLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: theme.primary,
    letterSpacing: 1,
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 7,
  },

  infoText: {
    fontSize: 15,
    color: theme.muted,
  },

  infoValue: {
    fontSize: 15,
    color: theme.dark,
    fontWeight: '700',
  },
});
