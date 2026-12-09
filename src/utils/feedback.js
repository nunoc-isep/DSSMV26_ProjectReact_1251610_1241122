import * as Haptics from 'expo-haptics';

// Vibração ao acertar ou errar
export function answerFeedback(correct) {
  Haptics.notificationAsync(
    correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error
  ).catch(() => {});
}
