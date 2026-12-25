import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import {
  formatDate,
  theme,
} from '../ui';

export default function NoteCard({
  note,
  onOpen,
  onPin,
}) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: note.color || '#E9DFFF',
        },
      ]}
    >
      <View style={styles.top}>
        <Text
          style={styles.category}
          numberOfLines={1}
        >
          {note.category}
        </Text>

        <Pressable
          onPress={() => onPin(note.id)}
          accessibilityLabel={
            note.pinned
              ? 'Bỏ ghim'
              : 'Ghim ghi chú'
          }
          hitSlop={8}
        >
          <Text style={styles.pin}>
            {note.pinned ? '📌' : '☆'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => onOpen(note.id)}
        style={styles.cardBody}
      >
        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {note.title}
        </Text>

        <Text
          style={styles.content}
          numberOfLines={4}
        >
          {note.content}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.date}>
            {formatDate(note.updatedAt)}
          </Text>

          <View style={styles.arrowBox}>
            <Text style={styles.arrow}>
              ↗
            </Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 210,
    borderRadius: 24,
    padding: 16,
    margin: 5,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 5,
  },

  category: {
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    color: '#59466F',
  },

  pin: {
    fontSize: 22,
    color: '#59466F',
  },

  cardBody: {
    flex: 1,
  },

  title: {
    fontSize: 19,
    fontWeight: '900',
    color: theme.dark,
    marginBottom: 10,
  },

  content: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: '#62576F',
    marginBottom: 15,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
  },

  date: {
    fontSize: 11,
    fontWeight: '600',
    color: '#62576F',
  },

  arrowBox: {
    width: 29,
    height: 29,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.65)',
  },

  arrow: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.dark,
  },
});
