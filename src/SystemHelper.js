/*!
 * -----------------------------------------------------------------------------
 * SystemHelper.js
 * -----------------------------------------------------------------------------
 * A modern helper library for Tampermonkey automation.
 *
 * Target Environment
 * -----------------------------------------------------------------------------
 * Chrome       : 126+
 * Tampermonkey : 5.3.0+
 * jQuery       : 3.7.1+
 * ECMAScript   : ES2020+
 *
 * Repository
 * -----------------------------------------------------------------------------
 * https://github.com/gibisourcefiles/SystemHelper
 *
 * License
 * -----------------------------------------------------------------------------
 * MIT License
 * -----------------------------------------------------------------------------
 */

(function (window, $) {

    'use strict';

    //--------------------------------------------------------------------------
    // Prevent duplicate loading
    //--------------------------------------------------------------------------

    if (window.System) {
        console.warn('[System] SystemHelper is already loaded.');
        return;
    }

    //--------------------------------------------------------------------------
    // Environment Check
    //--------------------------------------------------------------------------

    if (!$ || !$.fn) {
        throw new Error('[System] jQuery is required.');
    }

    //--------------------------------------------------------------------------
    // Global Namespace
    //--------------------------------------------------------------------------

    const System = {};

    //--------------------------------------------------------------------------
    // Version
    //--------------------------------------------------------------------------

    System.version = Object.freeze({

        major: 0,

        minor: 1,

        patch: 0,

        build: 1,

        text: '0.1.0'

    });

    //--------------------------------------------------------------------------
    // Runtime Information
    //--------------------------------------------------------------------------

    System.info = {

        initialized: false,

        startedAt: new Date(),

        url: window.location.href,

        jquery: $.fn.jquery

    };

    //--------------------------------------------------------------------------
    // Default Configuration
    //--------------------------------------------------------------------------

    System.defaults = Object.freeze({

        debug: false,

        timeout: 10000,

        interval: 50,

        retryCount: 3,

        retryDelay: 250,

        throwOnTimeout: true,

        logPrefix: '[System]'

    });

    //--------------------------------------------------------------------------
    // Active Configuration
    //--------------------------------------------------------------------------

    System.config = Object.assign({}, System.defaults);

    //--------------------------------------------------------------------------
    // Reset Configuration
    //--------------------------------------------------------------------------

    /**
     * Restores all configuration values to defaults.
     */
    System.resetConfig = function () {

        Object.assign(System.config, System.defaults);

    };

    //--------------------------------------------------------------------------
    // Logger
    //--------------------------------------------------------------------------

    /**
     * Writes a debug message.
     *
     * @param {...*} args
     */
    System.log = function (...args) {

        if (!System.config.debug) {
            return;
        }

        console.log(System.config.logPrefix, ...args);

    };

    /**
     * Writes a warning.
     *
     * @param {...*} args
     */
    System.warn = function (...args) {

        console.warn(System.config.logPrefix, ...args);

    };

    /**
     * Writes an error.
     *
     * @param {...*} args
     */
    System.error = function (...args) {

        console.error(System.config.logPrefix, ...args);

    };


    //--------------------------------------------------------------------------
    // Utility Functions
    //--------------------------------------------------------------------------

    /**
     * Waits for the specified duration.
     *
     * @param {number} ms Milliseconds.
     * @returns {Promise<void>}
     */
    System.sleep = function (ms) {

        ms = Number(ms);

        if (Number.isNaN(ms) || ms < 0) {
            ms = 0;
        }

        return new Promise(function (resolve) {
            window.setTimeout(resolve, ms);
        });

    };

    /**
     * Returns true if the value is a string.
     *
     * @param {*} value
     * @returns {boolean}
     */
    System.isString = function (value) {

        return typeof value === 'string';

    };

    /**
     * Returns true if the value is a function.
     *
     * @param {*} value
     * @returns {boolean}
     */
    System.isFunction = function (value) {

        return typeof value === 'function';

    };

    /**
     * Returns true if the value is a jQuery object.
     *
     * @param {*} value
     * @returns {boolean}
     */
    System.isJQuery = function (value) {

        return !!(
            value &&
            value.jquery &&
            value.length !== undefined
        );

    };

    /**
     * Returns true if the value is a DOM element.
     *
     * Cross-frame compatible.
     *
     * @param {*} value
     * @returns {boolean}
     */
    System.isElement = function (value) {

        return !!(
            value &&
            value.nodeType === 1
        );

    };

    /**
     * Throws a formatted System error.
     *
     * @param {string} message
     * @throws {Error}
     */
    function throwError(message) {

        throw new Error(
            System.config.logPrefix + ' ' + message
        );

    }

    /**
     * Merges user options with defaults.
     *
     * @param {Object} defaults
     * @param {Object} options
     * @returns {Object}
     */
    function resolveOptions(defaults, options) {

        return $.extend(
            {},
            defaults,
            options || {}
        );

    }


    //--------------------------------------------------------------------------
    // Initialization
    //--------------------------------------------------------------------------

    System.info.initialized = true;

    //--------------------------------------------------------------------------
    // Export
    //--------------------------------------------------------------------------

    window.System = Object.freeze(System);

})(window, window.jQuery);