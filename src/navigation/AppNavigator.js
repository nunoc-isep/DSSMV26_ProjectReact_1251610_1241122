import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, stackScreenOptions } from '../config/theme';
import Button from '../components/Button';
import HomeScreen from '../screens/HomeScreen';
import ChallengeListScreen from '../screens/ChallengeListScreen';
import ChallengeDetailScreen from '../screens/ChallengeDetailScreen';
import GameScreen from '../screens/GameScreen';
import ResultScreen from '../screens/ResultScreen';
import RankingScreen from '../screens/RankingScreen';
import ChallengeEditorScreen from '../screens/ChallengeEditorScreen';
import GenreRankingScreen from '../screens/GenreRankingScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 3 tabs: Explorar, Meus desafios e Géneros (ranking de acertos por género)
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...stackScreenOptions,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarIconStyle: { display: 'none' },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tab.Screen name="Explore" component={HomeScreen} options={{ title: 'Explorar', headerTitle: 'Explorar desafios' }} />
      <Tab.Screen
        name="MyChallenges"
        component={ChallengeListScreen}
        options={({ navigation }) => ({
          title: 'Meus desafios',
          headerRight: () => <Button small title="+ Novo" onPress={() => navigation.navigate('ChallengeEditor')} style={{ marginRight: 12 }} />,
        })}
      />
      <Tab.Screen name="GenreRanking" component={GenreRankingScreen} options={{ title: 'Géneros', headerTitle: 'Acertos por género' }} />
    </Tab.Navigator>
  );
}

// Stack principal: as tabs + ecrãs a que se chega a partir delas
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="ChallengeDetail" component={ChallengeDetailScreen} options={{ title: 'Desafio' }} />
      <Stack.Screen name="Game" component={GameScreen} options={{ title: 'Jogo', headerBackVisible: false, gestureEnabled: false }} />
      <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Fim do jogo' }} />
      <Stack.Screen name="Ranking" component={RankingScreen} options={{ title: 'Ranking' }} />
      <Stack.Screen name="ChallengeEditor" component={ChallengeEditorScreen} options={{ title: 'Novo desafio' }} />
    </Stack.Navigator>
  );
}
