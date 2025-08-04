import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const SettingsScreen = () => {
  const [biometricEnabled, setBiometricEnabled] = React.useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(true);

  const SettingItem = ({ title, subtitle, icon, onPress, showSwitch, switchValue, onSwitchChange }: any) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>{title}</Text>
          <Text style={styles.settingSubtitle}>{subtitle}</Text>
        </View>
      </View>
      {showSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#333333', true: '#4ECDC4' }}
          thumbColor={switchValue ? '#ffffff' : '#888888'}
        />
      ) : (
        <Text style={styles.settingArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* App Info */}
      <View style={styles.appInfoCard}>
        <LinearGradient
          colors={['#9945FF', '#14F195']}
          style={styles.appInfoGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.appName}>Losana Dashboard</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>Solana Mobile Wallet Dashboard</Text>
        </LinearGradient>
      </View>

      {/* Security Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <SettingItem
          title="Biometric Authentication"
          subtitle="Use fingerprint or face ID"
          icon="🛡️"
          showSwitch={true}
          switchValue={biometricEnabled}
          onSwitchChange={setBiometricEnabled}
        />
        <SettingItem
          title="Two-Factor Authentication"
          subtitle="Add extra security layer"
          icon="🔒"
          onPress={() => {}}
        />
        <SettingItem
          title="Change PIN"
          subtitle="Update your security PIN"
          icon="🔐"
          onPress={() => {}}
        />
        <SettingItem
          title="Backup Wallet"
          subtitle="Export your private keys"
          icon="💾"
          onPress={() => {}}
        />
      </View>

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>
        <SettingItem
          title="Notifications"
          subtitle="Receive transaction alerts"
          icon="🔔"
          showSwitch={true}
          switchValue={notificationsEnabled}
          onSwitchChange={setNotificationsEnabled}
        />
        <SettingItem
          title="Dark Mode"
          subtitle="Use dark theme"
          icon="🌙"
          showSwitch={true}
          switchValue={darkModeEnabled}
          onSwitchChange={setDarkModeEnabled}
        />
        <SettingItem
          title="Currency"
          subtitle="USD (Default)"
          icon="💵"
          onPress={() => {}}
        />
        <SettingItem
          title="Language"
          subtitle="English"
          icon="🌐"
          onPress={() => {}}
        />
      </View>

      {/* Network Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Network</Text>
        <SettingItem
          title="Network"
          subtitle="Mainnet Beta"
          icon="🌐"
          onPress={() => {}}
        />
        <SettingItem
          title="RPC Endpoint"
          subtitle="https://api.mainnet-beta.solana.com"
          icon="🔗"
          onPress={() => {}}
        />
        <SettingItem
          title="Transaction History"
          subtitle="View all transactions"
          icon="📊"
          onPress={() => {}}
        />
      </View>

      {/* Support & About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support & About</Text>
        <SettingItem
          title="Help & Support"
          subtitle="Get help with the app"
          icon="❓"
          onPress={() => {}}
        />
        <SettingItem
          title="Privacy Policy"
          subtitle="Read our privacy policy"
          icon="📄"
          onPress={() => {}}
        />
        <SettingItem
          title="Terms of Service"
          subtitle="Read our terms"
          icon="📋"
          onPress={() => {}}
        />
        <SettingItem
          title="About Losana"
          subtitle="Learn more about the app"
          icon="ℹ️"
          onPress={() => {}}
        />
      </View>

      {/* Developer Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Developer</Text>
        <SettingItem
          title="Author"
          subtitle="ana1yzer"
          icon="👨‍💻"
          onPress={() => {}}
        />
        <SettingItem
          title="Created"
          subtitle="17.05.2025"
          icon="📅"
          onPress={() => {}}
        />
        <SettingItem
          title="GitHub"
          subtitle="github.com/ana1yzer"
          icon="🐙"
          onPress={() => {}}
        />
      </View>

      {/* Logout */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>🚪 Logout</Text>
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
  appInfoCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  appInfoGradient: {
    padding: 25,
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  appVersion: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 10,
  },
  appDescription: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.6,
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#111111',
    borderRadius: 10,
    marginBottom: 10,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#888888',
  },
  settingArrow: {
    fontSize: 20,
    color: '#888888',
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default SettingsScreen; 