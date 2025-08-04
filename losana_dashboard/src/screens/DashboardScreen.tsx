import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import WalletConnectButton from '../components/WalletConnectButton';
import SolanaMobileService, { WalletInfo } from '../services/SolanaMobileService';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation();
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const mockWalletData = {
    balance: '2,847.32',
    currency: 'SOL',
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    coins: [
      { name: 'Solana', symbol: 'SOL', amount: '2847.32', value: '$284,732' },
      { name: 'USDC', symbol: 'USDC', amount: '1500.00', value: '$1,500' },
      { name: 'Raydium', symbol: 'RAY', amount: '125.50', value: '$125.50' },
    ],
  };

  useEffect(() => {
    if (walletInfo) {
      loadWalletData();
    }
  }, [walletInfo]);

  const loadWalletData = async () => {
    if (!walletInfo) return;
    
    setIsLoading(true);
    try {
      const walletBalance = await SolanaMobileService.getWalletBalance();
      setBalance(walletBalance);
    } catch (error) {
      console.error('Error loading wallet data:', error);
      Alert.alert('Error', 'Failed to load wallet data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletConnected = (wallet: WalletInfo) => {
    setWalletInfo(wallet);
    console.log('Wallet connected:', wallet);
  };

  const handleWalletDisconnected = () => {
    setWalletInfo(null);
    setBalance(null);
    console.log('Wallet disconnected');
  };

  const NavigationCard = ({ title, subtitle, icon, onPress, gradientColors }: any) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <LinearGradient
        colors={gradientColors}
        style={styles.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome to Losana</Text>
        <Text style={styles.subtitleText}>Your Solana Mobile Dashboard</Text>
      </View>

      {/* Solana Mobile Wallet Connection */}
      <WalletConnectButton
        onWalletConnected={handleWalletConnected}
        onWalletDisconnected={handleWalletDisconnected}
      />

      {/* Wallet Balance Card */}
      {walletInfo && (
        <View style={styles.balanceCard}>
          <LinearGradient
            colors={['#9945FF', '#14F195']}
            style={styles.balanceGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.balanceLabel}>Total Balance</Text>
            <Text style={styles.balanceAmount}>
              {isLoading ? 'Loading...' : balance ? `${balance.toFixed(2)}` : '0.00'}
            </Text>
            <Text style={styles.balanceCurrency}>{mockWalletData.currency}</Text>
            <Text style={styles.walletAddress}>
              {walletInfo.publicKey.toBase58().slice(0, 8)}...{walletInfo.publicKey.toBase58().slice(-8)}
            </Text>
            <View style={styles.mobileFeatures}>
              <Text style={styles.mobileFeature}>🔐 Seed Vault Protected</Text>
              <Text style={styles.mobileFeature}>📱 Mobile Wallet Adapter</Text>
              <Text style={styles.mobileFeature}>🛡️ Biometric Security</Text>
            </View>
          </LinearGradient>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.cardsContainer}>
          <NavigationCard
            title="Wallet"
            subtitle="View details & transactions"
            icon="💼"
            gradientColors={['#FF6B6B', '#FF8E53']}
            onPress={() => navigation.navigate('Wallet' as never)}
          />
          <NavigationCard
            title="Coins"
            subtitle="Manage your tokens"
            icon="🪙"
            gradientColors={['#4ECDC4', '#44A08D']}
            onPress={() => navigation.navigate('Coins' as never)}
          />
        </View>
      </View>

      {/* Solana Mobile Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Solana Mobile Features</Text>
        <View style={styles.mobileFeaturesContainer}>
          <View style={styles.mobileFeatureCard}>
            <Text style={styles.mobileFeatureIcon}>🔗</Text>
            <Text style={styles.mobileFeatureTitle}>Mobile Wallet Adapter</Text>
            <Text style={styles.mobileFeatureDesc}>
              Seamless wallet connection using Solana's Mobile Wallet Adapter protocol
            </Text>
          </View>
          <View style={styles.mobileFeatureCard}>
            <Text style={styles.mobileFeatureIcon}>🔐</Text>
            <Text style={styles.mobileFeatureTitle}>Seed Vault</Text>
            <Text style={styles.mobileFeatureDesc}>
              Secure key storage using device's secure enclave
            </Text>
          </View>
          <View style={styles.mobileFeatureCard}>
            <Text style={styles.mobileFeatureIcon}>🛡️</Text>
            <Text style={styles.mobileFeatureTitle}>Biometric Auth</Text>
            <Text style={styles.mobileFeatureDesc}>
              Fingerprint and Face ID authentication
            </Text>
          </View>
        </View>
      </View>

      {/* Recent Coins */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Coins</Text>
        {mockWalletData.coins.map((coin, index) => (
          <View key={index} style={styles.coinItem}>
            <View style={styles.coinInfo}>
              <Text style={styles.coinName}>{coin.name}</Text>
              <Text style={styles.coinSymbol}>{coin.symbol}</Text>
            </View>
            <View style={styles.coinAmounts}>
              <Text style={styles.coinAmount}>{coin.amount}</Text>
              <Text style={styles.coinValue}>{coin.value}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Settings Card */}
      <View style={styles.section}>
        <NavigationCard
          title="Settings"
          subtitle="App preferences & security"
          icon="⚙️"
          gradientColors={['#667eea', '#764ba2']}
          onPress={() => navigation.navigate('Settings' as never)}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  subtitleText: {
    fontSize: 16,
    color: '#888888',
  },
  balanceCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  balanceGradient: {
    padding: 25,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 10,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  balanceCurrency: {
    fontSize: 20,
    color: '#ffffff',
    marginBottom: 15,
  },
  walletAddress: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.7,
    fontFamily: 'monospace',
    marginBottom: 15,
  },
  mobileFeatures: {
    alignItems: 'center',
  },
  mobileFeature: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 2,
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
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    width: (width - 60) / 2,
    height: 120,
    borderRadius: 15,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    textAlign: 'center',
  },
  mobileFeaturesContainer: {
    gap: 15,
  },
  mobileFeatureCard: {
    backgroundColor: '#111111',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  mobileFeatureIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  mobileFeatureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  mobileFeatureDesc: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 20,
  },
  coinItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#111111',
    borderRadius: 10,
    marginBottom: 10,
  },
  coinInfo: {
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
  coinAmounts: {
    alignItems: 'flex-end',
  },
  coinAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  coinValue: {
    fontSize: 14,
    color: '#888888',
  },
});

export default DashboardScreen; 