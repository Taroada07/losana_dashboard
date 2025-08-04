import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const WalletScreen = () => {
  const mockWalletData = {
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    balance: '2,847.32',
    currency: 'SOL',
    network: 'Mainnet Beta',
    transactions: [
      {
        id: '1',
        type: 'received',
        amount: '+50.00',
        currency: 'SOL',
        from: '0x1234...5678',
        to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
        timestamp: '2025-01-17 14:30:25',
        status: 'confirmed',
      },
      {
        id: '2',
        type: 'sent',
        amount: '-25.50',
        currency: 'SOL',
        from: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
        to: '0x9876...4321',
        timestamp: '2025-01-17 12:15:10',
        status: 'confirmed',
      },
      {
        id: '3',
        type: 'received',
        amount: '+100.00',
        currency: 'USDC',
        from: '0xabcd...efgh',
        to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
        timestamp: '2025-01-16 09:45:33',
        status: 'confirmed',
      },
    ],
  };

  const TransactionItem = ({ transaction }: any) => (
    <View style={styles.transactionItem}>
      <View style={styles.transactionHeader}>
        <Text style={[
          styles.transactionType,
          { color: transaction.type === 'received' ? '#4ECDC4' : '#FF6B6B' }
        ]}>
          {transaction.type === 'received' ? '↗️ Received' : '↘️ Sent'}
        </Text>
        <Text style={[
          styles.transactionAmount,
          { color: transaction.type === 'received' ? '#4ECDC4' : '#FF6B6B' }
        ]}>
          {transaction.amount} {transaction.currency}
        </Text>
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionAddress}>
          {transaction.type === 'received' ? 'From: ' : 'To: '}
          {transaction.type === 'received' ? transaction.from : transaction.to}
        </Text>
        <Text style={styles.transactionTime}>{transaction.timestamp}</Text>
      </View>
      <View style={styles.transactionStatus}>
        <Text style={styles.statusText}>{transaction.status}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Wallet Info Card */}
      <View style={styles.walletCard}>
        <LinearGradient
          colors={['#9945FF', '#14F195']}
          style={styles.walletGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.walletTitle}>Wallet Address</Text>
          <Text style={styles.walletAddress}>{mockWalletData.address}</Text>
          <View style={styles.walletStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Network</Text>
              <Text style={styles.statValue}>{mockWalletData.network}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Balance</Text>
              <Text style={styles.statValue}>{mockWalletData.balance} {mockWalletData.currency}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📤 Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📥 Receive</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>🔄 Swap</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Transaction History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {mockWalletData.transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </View>

      {/* Wallet Security */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <View style={styles.securityItem}>
          <Text style={styles.securityLabel}>🔐 Private Key</Text>
          <Text style={styles.securityStatus}>Secured in Seed Vault</Text>
        </View>
        <View style={styles.securityItem}>
          <Text style={styles.securityLabel}>🛡️ Biometric Auth</Text>
          <Text style={styles.securityStatus}>Enabled</Text>
        </View>
        <View style={styles.securityItem}>
          <Text style={styles.securityLabel}>🔒 2FA</Text>
          <Text style={styles.securityStatus}>Enabled</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  walletCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  walletGradient: {
    padding: 25,
  },
  walletTitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 10,
  },
  walletAddress: {
    fontSize: 14,
    color: '#ffffff',
    fontFamily: 'monospace',
    marginBottom: 20,
    textAlign: 'center',
  },
  walletStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.7,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#111111',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  transactionItem: {
    backgroundColor: '#111111',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  transactionType: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionDetails: {
    marginBottom: 10,
  },
  transactionAddress: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 5,
  },
  transactionTime: {
    fontSize: 12,
    color: '#666666',
  },
  transactionStatus: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    color: '#4ECDC4',
    textTransform: 'uppercase',
  },
  securityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#111111',
    borderRadius: 10,
    marginBottom: 10,
  },
  securityLabel: {
    fontSize: 16,
    color: '#ffffff',
  },
  securityStatus: {
    fontSize: 14,
    color: '#4ECDC4',
  },
});

export default WalletScreen; 