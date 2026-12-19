import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { createVisit } from '../database/visitRepository';

import { RootStackParamList } from '../types/navigation.types';

import { VisitOutcome } from '../types/visit.types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'AddVisit'
>;

const outcomes: { label: string; value: VisitOutcome }[] = [
  { label: 'Successful', value: 'successful' },
  { label: 'Not Available', value: 'not_available' },
  { label: 'Follow Up', value: 'follow_up' },
];

export default function AddVisitScreen({ navigation }: Props) {
  const [shopName, setShopName] = useState('');
  const [note, setNote] = useState('');
  const [outcome, setOutcome] =
    useState<VisitOutcome>('successful');

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!shopName.trim()) {
      Alert.alert('Validation', 'Please enter shop name');
      return;
    }

    if (saving) return;

    try {
      setSaving(true);

      await createVisit({
        shop_name: shopName,
        outcome,
        note,
      });

      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Unable to save visit locally');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Shop Name *</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter shop name"
        value={shopName}
        onChangeText={setShopName}
      />

      <Text style={styles.label}>Visit Outcome</Text>

      <View style={styles.outcomeContainer}>
        {outcomes.map(item => (
          <TouchableOpacity
            key={item.value}
            style={[
              styles.outcomeButton,
              outcome === item.value && styles.selectedOutcome,
            ]}
            onPress={() => setOutcome(item.value)}
          >
            <Text
              style={[
                styles.outcomeText,
                outcome === item.value && styles.selectedOutcomeText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Visit Notes</Text>

      <TextInput
        style={[styles.input, styles.noteInput]}
        placeholder="Add visit notes..."
        multiline
        value={note}
        onChangeText={setNote}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.saveText}>Save Visit</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.helper}>
        Your visit is saved on this device first. It can sync when
        an internet connection is available.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 10,
    marginTop: 18,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: '#172033',
  },
  outcomeContainer: {
    gap: 10,
  },
  outcomeButton: {
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedOutcome: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  outcomeText: {
    color: '#475569',
    fontWeight: '600',
  },
  selectedOutcomeText: {
    color: '#2563EB',
  },
  noteInput: {
    height: 120,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    alignItems: 'center',
    borderRadius: 12,
    marginTop: 28,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  helper: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 16,
    lineHeight: 20,
  },
});