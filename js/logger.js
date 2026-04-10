/**
 * @file logger.js
 * @description Centralised logging utility.
 *
 * Levels:
 *   LOG   – informational, written to console only
 *   WARN  – non-critical issues, written to console
 *   ERROR – critical issues, written to console + triggers a browser push notification
 *
 * Usage:
 *   Logger.log('App started');
 *   Logger.warn('Slow render detected');
 *   Logger.error('Failed to render output');
 */

const Logger = (() => {

  /* === Config === */
  const APP_NAME = 'Hello World App';

  /* === Helpers === */

  /**
   * Formats a log message with a timestamp prefix.
   * @param {string} level - Log level label.
   * @param {string} message - The message to format.
   * @returns {string}
   */
  function format(level, message) {
    const time = new Date().toISOString();
    return `[${time}] [${level}] ${message}`;
  }

  /**
   * Requests notification permission and sends a browser push notification.
   * Only fires for ERROR-level messages.
   * @param {string} message - The critical error message.
   */
  function pushNotification(message) {
    if (!('Notification' in window)) {
      console.warn(format('WARN', 'Browser notifications are not supported.'));
      return;
    }

    const send = () => new Notification(APP_NAME + ' — Critical Error', {
      body: message,
      icon: '../assets/icon.png', // optional: add a project icon here
    });

    if (Notification.permission === 'granted') {
      send();
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') send();
      });
    }
  }

  /* === Public API === */

  return {
    /**
     * Logs an informational message.
     * @param {string} message
     */
    log(message) {
      console.log(format('LOG', message));
    },

    /**
     * Logs a non-critical warning.
     * @param {string} message
     */
    warn(message) {
      console.warn(format('WARN', message));
    },

    /**
     * Logs a critical error and pushes a browser notification.
     * @param {string} message
     */
    error(message) {
      console.error(format('ERROR', message));
      pushNotification(message);
    },
  };

})();
