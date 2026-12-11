/**
 * @copyright 2026 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { exec } from 'node:child_process';

/**
 * Types
 */
import type { Timer } from './timer.ts';

export const notify = (timer: Timer) => {
  const title = 'PomoShell';
  const description = `Your ${timer.isWork ? 'Work' : 'Break'} session has been completed`;

  if (process.platform === 'darwin') {
    const script = `display notification "${description}" with title "${title}"`;

    exec(`osascript -e '${script}'`);
  } else if (process.platform === 'linux') {
    exec(`notify-send "${title}" "${description}"`);
  } else if (process.platform === 'win32') {
    const psScript = `
    [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
      $template = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)
      $textNodes = $template.GetElementsByTagName("text")
      $textNodes.Item(0).AppendChild($template.CreateTextNode('${title}')) | Out-Null
      $textNodes.Item(1).AppendChild($template.CreateTextNode('${description}')) | Out-Null
      $toast = [Windows.UI.Notifications.ToastNotification]::new($template);
      $notifier = [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier("PomoShell")
      $notifier.Show($toast)
`;

    const encodeCommand = Buffer.from(psScript, 'utf16le').toString('base64');

    exec(
      `powershell.exe -NoProfile -NonInterctive -EncodedCommand ${encodeCommand}`,
      (error) => {
        if (error) {
          console.error('Failed to trigger notification', error);
        }
      },
    );
  }
};
