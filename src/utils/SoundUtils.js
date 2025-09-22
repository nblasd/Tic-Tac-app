import { Audio } from 'expo-av';

class SoundUtils {
  static async playWinSound() {
    try {
      // Create a simple victory sound
      const soundObject = new Audio.Sound();
      await soundObject.loadAsync({
        uri: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzqJ0fPTgjMGHm7A7+OZURE=',
      });
      await soundObject.playAsync();
    } catch (error) {
      console.log('Win sound not available');
    }
  }

  static async playDrawSound() {
    try {
      // Create a simple draw sound
      const soundObject = new Audio.Sound();
      await soundObject.loadAsync({
        uri: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzqJ0fPTgjMGHm7A7+OZURE=',
      });
      await soundObject.playAsync();
    } catch (error) {
      console.log('Draw sound not available');
    }
  }

  static async playNewGameSound() {
    try {
      // Create a simple new game sound
      const soundObject = new Audio.Sound();
      await soundObject.loadAsync({
        uri: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzqJ0fPTgjMGHm7A7+OZURE=',
      });
      await soundObject.playAsync();
    } catch (error) {
      console.log('New game sound not available');
    }
  }
}

export default SoundUtils;
