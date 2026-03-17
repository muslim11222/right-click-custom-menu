<?php
/**
 * Plugin Name: Right Click Custom Menu
 * Description: Custom right-click context menu for frontend users.
 * Version: 1.0
 * Author: Muslim khan
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

final class RCCM_Main {

    public function __construct() {
        add_action( 'wp_enqueue_scripts', [ $this, 'rccm_enqueue_assets' ] );
    }

    public function rccm_enqueue_assets() {
        wp_enqueue_style(
            'rccm-style',
            plugin_dir_url( __FILE__ ) . 'assets/css/rccm-style.css',
            [],
            '1.0'
        );

        wp_enqueue_script(
            'rccm-script',
            plugin_dir_url( __FILE__ ) . 'assets/js/rccm-script.js',
            [ 'jquery' ],
            '1.0',
            true
        );
    }
}

new RCCM_Main();