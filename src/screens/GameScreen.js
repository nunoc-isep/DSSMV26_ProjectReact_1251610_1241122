import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import Timer from '../components/Timer';
import Waveform from '../components/Waveform';
import AnswerButton from '../components/AnswerButton';
import { colors, radius } from '../config/theme';
import { QUESTIONS } from '../mock/mockData';
import { calculatePoints } from '../utils/scoring';

const TOTAL_SECONDS = 30;

// Ecrã 3 · Jogo
// TODO: tocar o previewUrl do iTunes e vibrar ao acertar/errar (expo-audio, expo-haptics)
export default function GameScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const [round, setRound] = useState(0);
  const [points, setPoints] = useState(0);
  const [hits, setHits] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [selected, setSelected] = useState(null); // índice escolhido; -1 = acabou o tempo

  const question = QUESTIONS[round];
  const answered = selected !== null;

  // Contagem decrescente enquanto não há resposta
  useEffect(() => {
    if (answered) return undefined;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [answered, round]);

  // Tempo esgotado conta como errado
  useEffect(() => {
    if (!answered && secondsLeft <= 0) setSelected(-1);
  }, [secondsLeft, answered]);

  // Depois de responder, mostra o resultado da ronda e avança
  useEffect(() => {
    if (!answered) return undefined;
    const id = setTimeout(() => {
      if (round + 1 >= QUESTIONS.length) {
        navigation.replace('Result', { challengeId, points, hits, total: QUESTIONS.length });
      } else {
        setRound((r) => r + 1);
        setSelected(null);
        setSecondsLeft(TOTAL_SECONDS);
      }
    }, 1200);
    return () => clearTimeout(id);
  }, [answered]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = (index) => {
    if (answered) return;
    setSelected(index);
    if (index === question.correct) {
      setPoints((p) => p + calculatePoints(secondsLeft, TOTAL_SECONDS));
      setHits((h) => h + 1);
    }
  };

  const stateOf = (index) => {
    if (!answered) return 'idle';
    if (index === question.correct) return 'correct';
    if (index === selected) return 'wrong';
    return 'dimmed';
  };

  return (
    <Screen>
      <View style={styles.top}>
        <Text style={styles.topText}>
          Ronda {round + 1}/{QUESTIONS.length}
        </Text>
        <Text style={styles.topText}>{points} pts</Text>
      </View>
      <Timer secondsLeft={secondsLeft} totalSeconds={TOTAL_SECONDS} />
      <View style={styles.player}>
        <Waveform />
        <Text style={styles.meta}>A tocar o excerto de 30 s…</Text>
      </View>
      {question.options.map((label, index) => (
        <AnswerButton
          key={label}
          label={label}
          state={stateOf(index)}
          disabled={answered}
          onPress={() => handleAnswer(index)}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  topText: { color: colors.text, fontSize: 18, fontWeight: '700' },
  player: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 28,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  meta: { color: colors.muted, fontSize: 13 },
});
