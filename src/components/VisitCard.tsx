
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Visit } from '../types/visit.types';
import SyncStatus from './SyncStatus';

interface Props {
  visit: Visit;
}

const VisitCard: React.FC<Props> = ({ visit }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.shopName}>
          {visit.shop_name}
        </Text>

        <SyncStatus status={visit.sync_status} />
      </View>

      <Text style={styles.outcome}>
        Outcome: {visit.outcome.replace('_', ' ')}
      </Text>

      {visit.note ? (
        <Text style={styles.note}>
          {visit.note}
        </Text>
      ) : null}

      <Text style={styles.date}>
        {new Date(visit.created_at).toLocaleString()}
      </Text>

      {visit.last_error ? (
        <Text style={styles.error}>
          Error: {visit.last_error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 12,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  shopName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  outcome: {
    fontSize: 14,
    color: '#374151',
    textTransform: 'capitalize',
  },
  note: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 10,
  },
  error: {
    fontSize: 12,
    color: '#DC2626',
    marginTop: 8,
  },
});

export default VisitCard;
