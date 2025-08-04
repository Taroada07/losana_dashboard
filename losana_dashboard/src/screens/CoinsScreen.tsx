import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const CoinsScreen = () => {
  const mockCoinsData = {
    totalValue: '$287,357.50',
    portfolioChange: '+12.5%',
    coins: [
      {
        id: '1',
        name: 'Solana',
        symbol: 'SOL',
        amount: '2847.32',
        value: '$284,732.00',
        price: '$100.00',
        change24h: '+5.2%',
        icon: '🟣',
      },
      {
        id: '2',
        name: 'USD Coin',
        symbol: 'USDC',
        amount: '1500.00',
        value: '$1,500.00',
        price: '$1.00',
        change24h: '0.0%',
        icon: '🔵',
      },
      {
        id: '3',
        name: 'Raydium',
        symbol: 'RAY',
        amount: '125.50',
        value: '$125.50',
        price: '$1.00',
        change24h: '+2.1%',
        icon: '🟡',
      },
      {
        id: '4',
        name: 'Serum',
        symbol: 'SRM',
        amount: '500.00',
        value: '$500.00',
        price: '$1.00',
        change24h: '-1.5%',
        icon: '🟢',
      },
      {
        id: '5',
        name: 'Bonk',
        symbol: 'BONK',
        amount: '1000000.00',
        value: '$500.00',
        price: '$0.0005',
        change24h: '+15.3%',
        icon: '🟠',
      },
    ],
  };

  const CoinItem = ({ coin }: any) => (
    <TouchableOpacity style={styles.coinItem}>
      <View style={styles.coinHeader}>
        <View style={styles.coinInfo}>
          <Text style={styles.coinIcon}>{coin.icon}</Text>
          <View style={styles.coinDetails}>
            <Text style={styles.coinName}>{coin.name}</Text>
            <Text style={styles.coinSymbol}>{coin.symbol}</Text>
          </View>
        </View>
        <View style={styles.coinValues}>
          <Text style={styles.coinValue}>{coin.value}</Text>
          <Text style={[
            styles.coinChange,
            { color: coin.change24h.startsWith('+') ? '#4ECDC4' : coin.change24h.startsWith('-') ? '#FF6B6B' : '#888888' }
          ]}>
            {coin.change24h}
          </Text>
        </View>
      </View>
      <View style={styles.coinFooter}>
        <Text style={styles.coinAmount}>{coin.amount} {coin.symbol}</Text>
        <Text style={styles.coinPrice}>${coin.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Portfolio Overview */}
      <View style={styles.portfolioCard}>
        <LinearGradient
          colors={['#9945FF', '#14F195']}
          style={styles.portfolioGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.portfolioTitle}>Portfolio Value</Text>
          <Text style={styles.portfolioValue}>{mockCoinsData.totalValue}</Text>
          <Text style={styles.portfolioChange}>{mockCoinsData.portfolioChange}</Text>
        </LinearGradient>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>🔄 Swap</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📈 Buy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📉 Sell</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Coins List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Tokens</Text>
        {mockCoinsData.coins.map((coin) => (
          <CoinItem key={coin.id} coin={coin} />
        ))}
      </View>

      {/* Market Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Market Overview</Text>
        <View style={styles.marketStats}>
          <View style={styles.marketStat}>
            <Text style={styles.marketStatLabel}>Total Tokens</Text>
            <Text style={styles.marketStatValue}>{mockCoinsData.coins.length}</Text>
          </View>
          <View style={styles.marketStat}>
            <Text style={styles.marketStatLabel}>24h Change</Text>
            <Text style={styles.marketStatValue}>{mockCoinsData.portfolioChange}</Text>
          </View>
          <View style={styles.marketStat}>
            <Text style={styles.marketStatLabel}>Network</Text>
            <Text style={styles.marketStatValue}>Solana</Text>
          </View>
        </View>
      </View>

      {/* Add Token */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.addTokenButton}>
          <Text style={styles.addTokenButtonText}>➕ Add Token</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  portfolioCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  portfolioGradient: {
    padding: 25,
    alignItems: 'center',
  },
  portfolioTitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 10,
  },
  portfolioValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  portfolioChange: {
    fontSize: 18,
    color: '#4ECDC4',
    fontWeight: 'bold',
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
  coinItem: {
    backgroundColor: '#111111',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  coinHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  coinInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  coinDetails: {
    flex: 1,
  },
  coinName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  coinSymbol: {
    fontSize: 14,
    color: '#888888',
  },
  coinValues: {
    alignItems: 'flex-end',
  },
  coinValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  coinChange: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  coinFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coinAmount: {
    fontSize: 14,
    color: '#888888',
  },
  coinPrice: {
    fontSize: 14,
    color: '#888888',
  },
  marketStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  marketStat: {
    flex: 1,
    backgroundColor: '#111111',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  marketStatLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 5,
  },
  marketStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  addTokenButton: {
    backgroundColor: '#111111',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#333333',
    borderStyle: 'dashed',
  },
  addTokenButtonText: {
    fontSize: 16,
    color: '#888888',
    fontWeight: 'bold',
  },
});

export default CoinsScreen; 