import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import NoteCard from '../components/NoteCard';

import {
  theme,
  common,
  categories,
  formatDate,
} from '../ui';

export default function NotesListScreen({
  notes,
  onCreate,
  onOpen,
  onPin,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');

  const { width } = useWindowDimensions();

  const columns = width < 350 ? 1 : 2;

  const filters = [
    'Tất cả',
    'Đã ghim',
    ...categories,
  ];

  const keyword = search.trim().toLowerCase();

  const filteredNotes = notes
    .filter((item) => {
      const matchedSearch =
        item.title.toLowerCase().includes(keyword) ||
        item.content.toLowerCase().includes(keyword);

      const matchedCategory =
        filter === 'Tất cả' ||
        (filter === 'Đã ghim' && item.pinned) ||
        item.category === filter;

      return matchedSearch && matchedCategory;
    })
    .sort((a, b) => {
      if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
      }

      return (
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
      );
    });

  const pinnedCount = notes.filter(
    (item) => item.pinned
  ).length;

  return (
    <SafeAreaView style={common.container}>
      <View style={styles.page}>
        <FlatList
          key={columns}
          data={filteredNotes}
          numColumns={columns}
          keyExtractor={(item) => String(item.id)}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 115,
          }}

          ListHeaderComponent={
            <View>
              <View style={styles.header}>
                <View>
                  <Text style={styles.brand}>
                    ✦ MY DIARY
                  </Text>

                  <Text style={styles.date}>
                    {formatDate(new Date())}
                  </Text>
                </View>

                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    ME
                  </Text>
                </View>
              </View>

              <Text style={styles.heading}>
                Sổ tay của tôi
              </Text>

              <Text style={styles.subtitle}>
                Lưu giữ những điều nhỏ bé mỗi ngày.
              </Text>

              <View style={styles.banner}>
                <View style={styles.circleOne} />
                <View style={styles.circleTwo} />

                <Text style={styles.bannerLabel}>
                  KHÔNG GIAN CỦA RIÊNG BẠN
                </Text>

                <View style={styles.bannerRow}>
                  <Text style={styles.bannerTitle}>
                    Viết hôm nay,
                    {'\n'}
                    nhớ ngày mai.
                  </Text>

                  <Text style={styles.bannerIcon}>
                    ✎
                  </Text>
                </View>

                <View style={styles.stats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                      {notes.length}
                    </Text>

                    <Text style={styles.statLabel}>
                      Ghi chú
                    </Text>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                      {pinnedCount}
                    </Text>

                    <Text style={styles.statLabel}>
                      Đã ghim
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.searchBox}>
                <Text style={styles.searchIcon}>
                  ⌕
                </Text>

                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Tìm kiếm ghi chú..."
                  placeholderTextColor="#9A91A4"
                  style={styles.searchInput}
                />

                {search.length > 0 && (
                  <Pressable
                    onPress={() => setSearch('')}
                  >
                    <Text style={styles.clear}>
                      ×
                    </Text>
                  </Pressable>
                )}
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.filters}
              >
                {filters.map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => setFilter(item)}
                    style={[
                      styles.filterButton,
                      filter === item &&
                        styles.filterActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        filter === item &&
                          styles.filterActiveText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  Ghi chú của bạn
                </Text>

                <Text style={styles.sectionCount}>
                  {filteredNotes.length} mục
                </Text>
              </View>
            </View>
          }

          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onOpen={onOpen}
              onPin={onPin}
            />
          )}

          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>
                📝
              </Text>

              <Text style={styles.emptyTitle}>
                {notes.length === 0
                  ? 'Trang giấy đầu tiên'
                  : 'Không tìm thấy ghi chú'}
              </Text>

              <Text style={styles.emptyText}>
                {notes.length === 0
                  ? 'Hãy bắt đầu viết những câu chuyện của riêng bạn.'
                  : 'Hãy thử từ khóa hoặc danh mục khác.'}
              </Text>
            </View>
          }
        />

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={onCreate}
        >
          <Text style={styles.addIcon}>
            +
          </Text>

          <Text style={styles.addText}>
            Viết ghi chú mới
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 18,
  },

  brand: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
    color: theme.primary,
  },

  date: {
    fontSize: 13,
    color: theme.muted,
    marginTop: 5,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E9DFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 16,
    fontWeight: '900',
    color: theme.primary,
  },

  heading: {
    fontSize: 34,
    fontWeight: '900',
    color: theme.dark,
  },

  subtitle: {
    color: theme.muted,
    fontSize: 14,
    marginTop: 6,
    marginBottom: 20,
  },

  banner: {
    backgroundColor: '#30243F',
    borderRadius: 27,
    padding: 22,
    marginBottom: 18,
    overflow: 'hidden',
  },

  circleOne: {
    position: 'absolute',
    width: 175,
    height: 175,
    borderRadius: 90,
    backgroundColor: '#49345F',
    right: -35,
    top: -50,
  },

  circleTwo: {
    position: 'absolute',
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: '#5F477D',
    right: 12,
    bottom: -45,
  },

  bannerLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#D7C6F6',
    letterSpacing: 1,
  },

  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  bannerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 26,
    lineHeight: 33,
    marginVertical: 14,
  },

  bannerIcon: {
    fontSize: 60,
    color: '#E9DFFF',
  },

  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },

  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 13,
    color: '#D7C6F6',
  },

  divider: {
    width: 1,
    height: 18,
    backgroundColor: '#806A9D',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#ECE6F1',
    marginBottom: 16,
  },

  searchIcon: {
    fontSize: 30,
    color: theme.primary,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    height: 53,
    fontSize: 16,
    color: theme.dark,
  },

  clear: {
    fontSize: 26,
    color: theme.primary,
    padding: 5,
  },

  filters: {
    gap: 8,
    paddingBottom: 18,
  },

  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 22,
    backgroundColor: '#EDE7F3',
  },

  filterActive: {
    backgroundColor: theme.primary,
  },

  filterText: {
    color: '#62576F',
    fontSize: 14,
    fontWeight: '700',
  },

  filterActiveText: {
    color: '#FFFFFF',
  },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: theme.dark,
  },

  sectionCount: {
    color: theme.muted,
    fontSize: 14,
  },

  empty: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    marginTop: 8,
  },

  emptyIcon: {
    fontSize: 45,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.dark,
    marginVertical: 10,
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 15,
    color: theme.muted,
    lineHeight: 23,
  },

  addButton: {
    position: 'absolute',
    bottom: 15,
    left: 20,
    right: 20,
    backgroundColor: theme.primary,
    minHeight: 60,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#7357A8',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  addIcon: {
    fontSize: 28,
    color: '#FFFFFF',
    marginRight: 10,
  },

  addText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
