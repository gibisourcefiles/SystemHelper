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
    // Initialization
    //--------------------------------------------------------------------------

    System.info.initialized = true;

    //--------------------------------------------------------------------------
    // Export
    //--------------------------------------------------------------------------

    window.System = Object.freeze(System);

})(window, window.jQuery);