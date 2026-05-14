import { registerRootComponent } from 'expo';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, Platform } from 'react-native';

import ScannerScreen      from './screens/ScannerScreen';
import InstrumentosScreen from './screens/InstrumentosScreen';
import EmprestimosScreen  from './screens/EmprestimosScreen';
import EnsaiosScreen      from './screens/EnsaiosScreen';
import PainelScreen       from './screens/PainelScreen';

const Tab = createBottomTabNavigator();

const C = {
  gold: '#C9A84C',
  ink:  '#0F0D0A',
  mute: '#4A4440',
  line: '#1E1A14',
};

// Ícones em texto simples — sem emoji, funciona em qualquer Android
const ICONS = {
  Scanner:      { icon: '(o)', label: 'SCANNER'   },
  Instrumentos: { icon: '♩',   label: 'ESTOQUE'   },
  Emprestimos:  { icon: '[≡]', label: 'EMPRÉSTIM' },
  Ensaios:      { icon: '|♩|', label: 'ENSAIOS'   },
  Painel:       { icon: '[|]', label: 'PAINEL'    },
};

const TabIcon = ({ name, focused }) => {
  const t = ICONS[name];
  return (
    <View style={s.tabItem}>
      <Text style={[s.tabIcon, focused && s.tabIconActive]}>{t.icon}</Text>
      <Text style={[s.tabLabel, focused && s.tabLabelActive]}>{t.label}</Text>
      {focused && <View style={s.tabIndicator} />}
    </View>
  );
};

function Root() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: s.tabBar,
            tabBarShowLabel: false,
            tabBarHideOnKeyboard: true,
          }}
        >
          {['Scanner','Instrumentos','Emprestimos','Ensaios','Painel'].map((name, i) => {
            const screens = { Scanner: ScannerScreen, Instrumentos: InstrumentosScreen, Emprestimos: EmprestimosScreen, Ensaios: EnsaiosScreen, Painel: PainelScreen };
            return (
              <Tab.Screen
                key={name}
                name={name}
                component={screens[name]}
                options={{
                  tabBarIcon: ({ focused }) => <TabIcon name={name} focused={focused} />,
                }}
              />
            );
          })}
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  tabBar: {
    backgroundColor: C.ink,
    borderTopWidth: 1,
    borderTopColor: C.line,
    height: Platform.OS === 'ios' ? 88 : 70,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 6,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
  },
  tabIcon:        { fontSize: 14, color: C.mute, fontWeight: '700' },
  tabIconActive:  { color: C.gold },
  tabLabel: {
    fontSize: 8,
    color: C.mute,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 3,
  },
  tabLabelActive: { color: C.gold, fontWeight: '800' },
  tabIndicator: {
    marginTop: 2,
    width: 16,
    height: 2,
    backgroundColor: C.gold,
    borderRadius: 2,
  },
});

registerRootComponent(Root);