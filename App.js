import React, { useState, useRef } from 'react';

import {
  Alert,
  StatusBar,
} from 'react-native';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [screen, setScreen] = useState('list');
  const [selectedId, setSelectedId] = useState(null);

  const nextId = useRef(1);

  const selectedNote = notes.find(
    (item) => item.id === selectedId
  );

  function goHome() {
    setSelectedId(null);
    setScreen('list');
  }

  function createNote() {
    setSelectedId(null);
    setScreen('form');
  }

  function openNote(id) {
    setSelectedId(id);
    setScreen('detail');
  }

  function editNote() {
    setScreen('form');
  }

  function cancelForm() {
    if (selectedNote) {
      setScreen('detail');
    } else {
      goHome();
    }
  }

  function saveNote(data) {
    if (selectedNote) {
      const updatedNote = {
        ...selectedNote,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      setNotes((oldNotes) =>
        oldNotes.map((item) =>
          item.id === selectedId
            ? updatedNote
            : item
        )
      );

      setScreen('detail');

      Alert.alert(
        'Thành công',
        'Ghi chú đã được cập nhật!'
      );
    } else {
      const newNote = {
        id: nextId.current,
        ...data,
        pinned: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      nextId.current += 1;

      setNotes((oldNotes) => [
        newNote,
        ...oldNotes,
      ]);

      setSelectedId(newNote.id);
      setScreen('detail');

      Alert.alert(
        'Thành công',
        'Đã lưu ghi chú mới!'
      );
    }
  }

  function togglePin(id) {
    setNotes((oldNotes) =>
      oldNotes.map((item) =>
        item.id === id
          ? {
              ...item,
              pinned: !item.pinned,
            }
          : item
      )
    );
  }

  function deleteNote() {
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa ghi chú này không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () => {
            setNotes((oldNotes) =>
              oldNotes.filter(
                (item) => item.id !== selectedId
              )
            );

            goHome();
          },
        },
      ]
    );
  }

  function renderScreen() {
    if (screen === 'form') {
      return (
        <NoteFormScreen
          note={selectedNote}
          onSave={saveNote}
          onCancel={cancelForm}
        />
      );
    }

    if (screen === 'detail' && selectedNote) {
      return (
        <NoteDetailScreen
          note={selectedNote}
          onBack={goHome}
          onEdit={editNote}
          onDelete={deleteNote}
          onPin={() => togglePin(selectedNote.id)}
        />
      );
    }

    return (
      <NotesListScreen
        notes={notes}
        onCreate={createNote}
        onOpen={openNote}
        onPin={togglePin}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {renderScreen()}
    </SafeAreaProvider>
  );
}
