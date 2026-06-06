import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderRadius: 9999,
    borderStyle: 'solid',
    top: '50%',
    left: '50%',
  },
  ring1: {
    width: 320,
    height: 320,
    marginTop: -160,
    marginLeft: -160,
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.18)',
  },
  ring2: {
    width: 260,
    height: 260,
    marginTop: -130,
    marginLeft: -130,
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.12)',
  },
  center: {
    alignItems: 'center',
    zIndex: 1,
  },
  orbWrap: {
    marginBottom: 28,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 40,
    elevation: 20,
  },
  orb: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbEmoji: {
    fontSize: 64,
  },
  title: {
    fontFamily: 'System',
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  titleAccent: {
    color: COLORS.primaryLight,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 8,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  loaderBg: {
    width: 120,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    marginTop: 48,
    overflow: 'hidden',
  },
  loaderFg: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 10,
  },
  loaderGrad: {
    height: '100%',
    borderRadius: 10,
  },
  version: {
    position: 'absolute',
    bottom: 36,
    fontSize: 11,
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 0.3,
  },
});
