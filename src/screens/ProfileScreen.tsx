import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useArcadeStore } from '@/store/useArcadeStore';
import { useAuthStore } from '@/store/useAuthStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';
import { formatTokens } from '@/utils/format';

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const tokenBalance = useArcadeStore((state) => state.tokenBalance);
  const favoriteCount = useArcadeStore((state) => state.favoriteIds.length);

  if (!user) {
    return null;
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Image source={{ uri: user.image }} style={styles.avatar} />
        <Text style={styles.name}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.username}>@{user.username}</Text>
      </View>

      <View style={styles.card}>
        <InfoRow label="Correo" value={user.email} />
        <InfoRow label="Saldo" value={formatTokens(tokenBalance)} />
        <InfoRow label="Máquinas favoritas" value={String(favoriteCount)} />
      </View>

      <Pressable onPress={() => void logout()} style={styles.logout}>
        <Text style={styles.logoutLabel}>Cerrar sesión</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.ink,
    padding: SPACING.lg,
    gap: SPACING.xl,
  },
  header: { alignItems: 'center', gap: SPACING.xs, paddingTop: SPACING.lg },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.surfaceRaised,
    marginBottom: SPACING.sm,
  },
  name: { fontSize: TYPOGRAPHY.heading, fontWeight: '700', color: COLORS.bone },
  username: { fontSize: TYPOGRAPHY.body, color: COLORS.muted },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.md },
  rowLabel: { fontSize: TYPOGRAPHY.body, color: COLORS.muted },
  rowValue: { flexShrink: 1, fontSize: TYPOGRAPHY.body, fontWeight: '700', color: COLORS.bone },
  logout: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.cabinet,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  logoutLabel: { fontSize: TYPOGRAPHY.body, fontWeight: '700', color: COLORS.cabinet },
});
