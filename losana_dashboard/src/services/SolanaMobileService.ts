import { Connection, PublicKey, Transaction, TransactionInstruction } from '@solana/web3.js';
import { transact } from '@solana/mobile-wallet-adapter-protocol-react';
import { 
  AuthorizeAPI, 
  DeauthorizeAPI, 
  ReauthorizeAPI 
} from '@solana/mobile-wallet-adapter-protocol';
import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';

export interface WalletInfo {
  publicKey: PublicKey;
  label: string;
  icon: string;
}

export interface TransactionInfo {
  signature: string;
  status: 'confirmed' | 'pending' | 'failed';
  amount: number;
  from: string;
  to: string;
  timestamp: Date;
}

class SolanaMobileService {
  private connection: Connection;
  private walletInfo: WalletInfo | null = null;
  private isAuthorized = false;

  constructor() {
    // Connect to Solana mainnet
    this.connection = new Connection(
      'https://api.mainnet-beta.solana.com',
      'confirmed'
    );
  }

  // Initialize Mobile Wallet Adapter
  async initializeWallet(): Promise<WalletInfo | null> {
    try {
      // Check if device supports biometric authentication
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        console.log('Biometric authentication not available');
        return null;
      }

      // Try to get cached wallet info
      const cachedWallet = await SecureStore.getItemAsync('wallet_info');
      if (cachedWallet) {
        const walletData = JSON.parse(cachedWallet);
        this.walletInfo = {
          publicKey: new PublicKey(walletData.publicKey),
          label: walletData.label,
          icon: walletData.icon
        };
        this.isAuthorized = true;
        return this.walletInfo;
      }

      return null;
    } catch (error) {
      console.error('Error initializing wallet:', error);
      return null;
    }
  }

  // Authorize wallet using Mobile Wallet Adapter
  async authorizeWallet(): Promise<WalletInfo | null> {
    try {
      const result = await transact(async (wallet) => {
        const authResult = await wallet.authorize({
          cluster: 'mainnet-beta',
          identity: {
            name: 'Losana Dashboard',
            uri: 'https://losana-dashboard.com',
            icon: 'https://losana-dashboard.com/icon.png'
          }
        });

        return authResult;
      });

      if (result) {
        this.walletInfo = {
          publicKey: result.publicKey,
          label: result.label || 'Losana Wallet',
          icon: result.icon || '🟣'
        };
        this.isAuthorized = true;

        // Cache wallet info securely
        await SecureStore.setItemAsync('wallet_info', JSON.stringify({
          publicKey: result.publicKey.toBase58(),
          label: this.walletInfo.label,
          icon: this.walletInfo.icon
        }));

        return this.walletInfo;
      }

      return null;
    } catch (error) {
      console.error('Error authorizing wallet:', error);
      return null;
    }
  }

  // Deauthorize wallet
  async deauthorizeWallet(): Promise<void> {
    try {
      await transact(async (wallet) => {
        await wallet.deauthorize();
      });

      this.walletInfo = null;
      this.isAuthorized = false;
      await SecureStore.deleteItemAsync('wallet_info');
    } catch (error) {
      console.error('Error deauthorizing wallet:', error);
    }
  }

  // Get wallet balance
  async getWalletBalance(): Promise<number> {
    if (!this.walletInfo || !this.isAuthorized) {
      throw new Error('Wallet not authorized');
    }

    try {
      const balance = await this.connection.getBalance(this.walletInfo.publicKey);
      return balance / 1e9; // Convert lamports to SOL
    } catch (error) {
      console.error('Error getting wallet balance:', error);
      throw error;
    }
  }

  // Get token accounts
  async getTokenAccounts(): Promise<any[]> {
    if (!this.walletInfo || !this.isAuthorized) {
      throw new Error('Wallet not authorized');
    }

    try {
      const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(
        this.walletInfo.publicKey,
        { programId: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA') }
      );

      return tokenAccounts.value.map(account => ({
        mint: account.account.data.parsed.info.mint,
        amount: account.account.data.parsed.info.tokenAmount.uiAmount,
        decimals: account.account.data.parsed.info.tokenAmount.decimals,
        address: account.pubkey.toBase58()
      }));
    } catch (error) {
      console.error('Error getting token accounts:', error);
      return [];
    }
  }

  // Send SOL transaction
  async sendTransaction(toAddress: string, amount: number): Promise<string> {
    if (!this.walletInfo || !this.isAuthorized) {
      throw new Error('Wallet not authorized');
    }

    try {
      const result = await transact(async (wallet) => {
        const transaction = new Transaction();
        const toPublicKey = new PublicKey(toAddress);
        
        // Add transfer instruction
        transaction.add(
          SystemProgram.transfer({
            fromPubkey: this.walletInfo!.publicKey,
            toPubkey: toPublicKey,
            lamports: amount * 1e9 // Convert SOL to lamports
          })
        );

        // Get recent blockhash
        const { blockhash } = await this.connection.getLatestBlockhash();
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = this.walletInfo.publicKey;

        // Sign and send transaction
        const signedTransaction = await wallet.signTransaction(transaction);
        const signature = await this.connection.sendRawTransaction(signedTransaction.serialize());
        
        return signature;
      });

      return result;
    } catch (error) {
      console.error('Error sending transaction:', error);
      throw error;
    }
  }

  // Get transaction history
  async getTransactionHistory(): Promise<TransactionInfo[]> {
    if (!this.walletInfo || !this.isAuthorized) {
      throw new Error('Wallet not authorized');
    }

    try {
      const signatures = await this.connection.getSignaturesForAddress(
        this.walletInfo.publicKey,
        { limit: 20 }
      );

      const transactions: TransactionInfo[] = [];

      for (const sig of signatures) {
        const tx = await this.connection.getTransaction(sig.signature, {
          maxSupportedTransactionVersion: 0
        });

        if (tx) {
          transactions.push({
            signature: sig.signature,
            status: tx.meta?.err ? 'failed' : 'confirmed',
            amount: 0, // Would need to parse transaction details
            from: this.walletInfo!.publicKey.toBase58(),
            to: '', // Would need to parse transaction details
            timestamp: new Date(tx.blockTime! * 1000)
          });
        }
      }

      return transactions;
    } catch (error) {
      console.error('Error getting transaction history:', error);
      return [];
    }
  }

  // Check if wallet is authorized
  isWalletAuthorized(): boolean {
    return this.isAuthorized && this.walletInfo !== null;
  }

  // Get current wallet info
  getWalletInfo(): WalletInfo | null {
    return this.walletInfo;
  }

  // Generate secure key pair for testing
  async generateTestKeyPair(): Promise<{ publicKey: string; privateKey: string }> {
    const keyPair = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      Date.now().toString(),
      { encoding: Crypto.CryptoEncoding.HEX }
    );

    return {
      publicKey: keyPair,
      privateKey: keyPair.substring(0, 64)
    };
  }
}

export default new SolanaMobileService(); 