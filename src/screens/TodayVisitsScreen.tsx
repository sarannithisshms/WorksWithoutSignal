
import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { getTodayVisits } from '../database/visitRepository';
import { syncPendingVisits } from '../services/syncService';

import { Visit } from '../types/visit.types';
import { RootStackParamList } from '../types/navigation.types';

import VisitCard from '../components/VisitCard';
import EmptyState from '../components/EmptyState';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'TodayVisits'
>;

export default function TodayVisitsScreen({
  navigation,
}: Props) {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [syncing, _setSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(false);

  // Load today's visits from SQLite
  const loadVisits = useCallback(async () => {
    const result = await getTodayVisits();
    setVisits(result);
  }, []);

  // Synchronize pending visits

  // Load visits whenever this screen gets focus
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const initialize = async () => {
        try {
          setLoading(true);

          await loadVisits();

          if (active) {
            await syncPendingVisits();
            await loadVisits();
          }
        } catch (error) {
          console.log('Unable to load visits:', error);
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      };

      initialize();

      return () => {
        active = false;
      };
    }, [loadVisits]),
  );

  // Listen for internet connection changes
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const online =
        Boolean(state.isConnected) &&
        state.isInternetReachable !== false;

      setIsOnline(online);

      if (online) {
        syncPendingVisits()
          .then(loadVisits)
          .catch(error => console.log('Sync error:', error));
      }
    });

    return unsubscribe;
  }, [loadVisits]);

  // Pull to refresh
  const handleRefresh = async () => {
    setRefreshing(true);

    try {
      await syncPendingVisits();
      await loadVisits();
    } catch (error) {
      console.log('Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Summary counts
  const pendingCount = visits.filter(
    item =>
      item.sync_status === 'pending' ||
      item.sync_status === 'failed',
  ).length;

  const syncedCount = visits.filter(
    item => item.sync_status === 'synced',
  ).length;

  return (
    <View style={styles.container}>

      {/* Summary Section */}
      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {visits.length}
          </Text>
          <Text style={styles.summaryLabel}>
            Total Visits
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {pendingCount}
          </Text>
          <Text style={styles.summaryLabel}>
            Pending
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {syncedCount}
          </Text>
          <Text style={styles.summaryLabel}>
            Synced
          </Text>
        </View>
      </View>

      {/* Network Status */}
      <View style={styles.connection}>
        <View
          style={[
            styles.connectionDot,
            {
              backgroundColor: isOnline
                ? '#16A34A'
                : '#D97706',
            },
          ]}
        />

        <Text style={styles.connectionText}>
          {isOnline
            ? 'Online'
            : 'Offline mode – visits saved locally'}
        </Text>

        {syncing && (
          <ActivityIndicator
            size="small"
            color="#2563EB"
          />
        )}
      </View>

      {/* Visits List */}
      <FlatList
        data={visits}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <VisitCard visit={item} />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color="#2563EB"
            />
          ) : (
            <EmptyState
              title="No visits today"
              message="Start visiting shops and record your activities here."
            />
          )
        }
      />

      {/* Add Visit Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddVisit')}
      >
        <Text style={styles.addButtonText}>
          + Log New Visit
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  summary: {
    flexDirection: 'row',
    padding: 14,
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 23,
    fontWeight: '800',
    color: '#172033',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  connection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  connectionDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  connectionText: {
    flex: 1,
    color: '#475569',
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    flexGrow: 1,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
