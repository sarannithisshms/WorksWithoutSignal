
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SyncStatus as SyncStatusType } from '../types/visit.types';

interface Props {
  status: SyncStatusType;
}

const statusConfig = {
  pending: {
    label: 'Pending',
    color: '#F59E0B',
  },
  syncing: {
    label: 'Syncing...',
    color: '#3B82F6',
  },
  synced: {
    label: 'Synced',
    color: '#16A34A',
  },
  failed: {
    label: 'Failed',
    color: '#DC2626',
  },
};

const SyncStatus: React.FC<Props> = ({ status }) => {
  const config = statusConfig[status];

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: `${config.color}15` },
      ]}
    >
      <View
        style={[
          styles.dot,
          { backgroundColor: config.color },
        ]}
      />

      <Text style={[styles.text, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    marginRight: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default SyncStatus;
