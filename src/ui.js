import React from 'react';

import {
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export const theme = {
  background: '#FAF7F2',
  primary: '#7357A8',
  dark: '#30243F',
  text: '#382D47',
  muted: '#82788C',
  white: '#FFFFFF',
  border: '#ECE6F1',
  danger: '#D94C69',
};

export const noteColors = [
  '#E9DFFF',
  '#FFE1E8',
  '#D9F2E6',
  '#FFF0C9',
  '#DCEAFF',
  '#FFDCC8',
];

export const categories = [
  'Học tập',
  'Cá nhân',
  'Ý tưởng',
  'Công việc',
];

export function formatDate(value) {
  const date = new Date(value);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return day + '/' + month + '/' + year;
}

export function formatTime(value) {
  const date = new Date(value);

  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');

  return hour + ':' + minute;
}

export function DiaryButton({
  title,
  onPress,
  color = theme.primary,
  textColor = '#FFFFFF',
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: color,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          { color: textColor },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export const common = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },

  page: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  heading: {
    fontSize: 29,
    fontWeight: '900',
    color: theme.dark,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.dark,
    marginBottom: 10,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECE6F1',
  },

  backText: {
    fontSize: 26,
    fontWeight: '700',
    color: theme.dark,
  },

  brand: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.primary,
    letterSpacing: 2,
  },
});

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  buttonText: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
});
