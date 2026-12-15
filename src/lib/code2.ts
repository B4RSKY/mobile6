// 1.3 FUNCTION: COMPLETE MISSION & CANCEL ALARM EARLY
export async function completeMissionAndCancelAlert() {
  if (!activeReminderId) {
    console.log("No active reminder to cancel.");
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;
  console.log("Mission accomplished! Scheduled alarm successfully canceled.");
}
