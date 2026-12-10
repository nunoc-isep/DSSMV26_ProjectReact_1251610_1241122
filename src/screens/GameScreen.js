import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import Timer from '../components/Timer';
import Waveform from '../components/Waveform';
import AnswerButton from '../components/AnswerButton';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import useApp from '../hooks/useApp';
import useSnippet from '../hooks/useSnippet';
import { answerFeedback } from '../utils/feedback';
import { answerQuestion, loadGame, nextRound } from '../context/actions/GameActions';

const TOTAL_SECONDS = 30;

// Uma ronda. Como o ecrã usa key={round}, o tempo recomeça a cada ronda.
function Round({ question, round, total, points, selected, dispatch }) {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const answered = selected !== null;

  useSnippet(question.previewUrl, !answered);

  // Contagem decrescente
  useEffect(() => {
    if (answered) return undefined;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [answered]);

  // Tempo esgotado conta como errado
  useEffect(() => {
    if (!answered && secondsLeft <= 0) {
      answerFeedback(false);
      dispatch(answerQuestion(-1, 0));
    }
  }, [secondsLeft, answered, dispatch]);

  // Depois de responder, mostra o resultado e passa à próxima ronda
  useEffect(() => {
    if (!answered) return undefined;
    const id = setTimeout(() => dispatch(nextRound()), 1200);
    return () => clearTimeout(id);
  }, [answered, dispatch]);

  const handleAnswer = (index) => {
    if (answered) return;
    answerFeedback(index === question.correct);
    dispatch(answerQuestion(index, secondsLeft));
  };

  const stateOf = (index) => {
    if (!answered) return 'idle';
    if (index === question.correct) return 'correct';
    if (index === selected) return 'wrong';
    return 'dimmed';
  };

  return (
    <>
      <View style={styles.top}>
        <Text style={styles.topText}>
          Ronda {round + 1}/{total}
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
          key={index}
          label={label}
          state={stateOf(index)}
          disabled={answered}
          onPress={() => handleAnswer(index)}
        />
      ))}
    </>
  );
}

// Ecrã 3 · Jogo
export default function GameScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const { state, dispatch } = useApp();
  const { game } = state;
  const [started, setStarted] = useState(false);

  // Ao abrir: vai buscar os excertos ao iTunes e monta as perguntas
  useEffect(() => {
    const challenge = state.challenges.data.find((c) => c.id === challengeId);
    if (challenge) loadGame(dispatch, challenge);
    setStarted(true);
  }, [challengeId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fim do jogo -> Resultado
  useEffect(() => {
    if (started && game.status === 'finished') navigation.replace('Result', { challengeId });
  }, [started, game.status, challengeId, navigation]);

  let content;
  if (!started || game.status === 'loading' || game.status === 'idle' || game.status === 'finished') {
    content = <ActivityIndicator size="large" color={colors.accent} style={{ marginTop: 32 }} />;
  } else if (game.status === 'error') {
    content = (
      <>
        <Text style={styles.error}>Erro: {game.error}</Text>
        <Button variant="outline" title="Voltar" onPress={() => navigation.goBack()} />
      </>
    );
  } else {
    content = (
      <Round
        key={game.round}
        question={game.questions[game.round]}
        round={game.round}
        total={game.questions.length}
        points={game.points}
        selected={game.selected}
        dispatch={dispatch}
      />
    );
  }

  return <Screen>{content}</Screen>;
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
  error: { color: colors.danger, fontSize: 15, textAlign: 'center' },
});
