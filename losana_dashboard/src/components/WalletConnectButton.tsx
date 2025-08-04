import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SolanaMobileService, { WalletInfo } from '../services/SolanaMobileService';

interface WalletConnectButtonProps {
  onWalletConnected?: (walletInfo: WalletInfo) => void;
  onWalletDisconnected?: () => void;
}

const WalletConnectButton: React.FC<WalletConnectButtonProps> = ({
  onWalletConnected,
  onWalletDisconnected,
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    initializeWallet();
  }, []);

  const initializeWallet = async () => {
    try {
      const wallet = await SolanaMobileService.initializeWallet();
      if (wallet) {
        setWalletInfo(wallet);
        setIsConnected(true);
        onWalletConnected?.(wallet);
      }
    } catch (error) {
      console.error('Error initializing wallet:', error);
    }
  };

  const handleConnect = async () => {
    setIsLoading(true);
    try {
      const wallet = await SolanaMobileService.authorizeWallet();
      if (wallet) {
        setWalletInfo(wallet);
        setIsConnected(true);
        onWalletConnected?.(wallet);
        Alert.alert('Success', 'Wallet connected successfully!');
      } else {
        Alert.alert('Error', 'Failed to connect wallet');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      Alert.alert('Error', 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setIsLoading(true);
    try {
      await SolanaMobileService.deauthorizeWallet();
      setWalletInfo(null);
      setIsConnected(false);
      onWalletDisconnected?.();
      Alert.alert('Success', 'Wallet disconnected successfully!');
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
      Alert.alert('Error', 'Failed to disconnect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  if (isConnected && walletInfo) {
    return (
      <View style={styles.connectedContainer}>
        <LinearGradient
          colors={['#4ECDC4', '#44A08D']}
          style={styles.connectedGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.connectedIcon}>{walletInfo.icon}</Text>
          <Text style={styles.connectedLabel}>{walletInfo.label}</Text>
          <Text style={styles.connectedAddress}>
            {walletInfo.publicKey.toBase58().slice(0, 8)}...
            {walletInfo.publicKey.toBase58().slice(-8)}
          </Text>
          <TouchableOpacity
            style={styles.disconnectButton}
            onPress={handleDisconnect}
            disabled={isLoading}
          >
            <Text style={styles.disconnectButtonText}>
              {isLoading ? 'Disconnecting...' : 'Disconnect'}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.connectButton}
      onPress={handleConnect}
      disabled={isLoading}
    >
      <LinearGradient
        colors={['#9945FF', '#14F195']}
        style={styles.connectGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.connectIcon}>🔗</Text>
        <Text style={styles.connectText}>
          {isLoading ? 'Connecting...' : 'Connect Solana Wallet'}
        </Text>
        <Text style={styles.connectSubtext}>
          Use Mobile Wallet Adapter
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  connectButton: {
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden',
  },
  connectGradient: {
    padding: 20,
    alignItems: 'center',
  },
  connectIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  connectText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  connectSubtext: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  connectedContainer: {
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden',
  },
  connectedGradient: {
    padding: 20,
    alignItems: 'center',
  },
  connectedIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  connectedLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  connectedAddress: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 15,
    fontFamily: 'monospace',
  },
  disconnectButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  disconnectButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default WalletConnectButton; 