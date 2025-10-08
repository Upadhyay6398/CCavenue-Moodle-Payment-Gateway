<?php

defined('MOODLE_INTERNAL') || die();

function xmldb_enrol_ccavenue_upgrade($oldversion) {
    global $CFG, $DB;
    $dbman = $DB->get_manager();
    
    // Upgrade from Moodle 3.1 to 5.0.2
    if ($oldversion < 2024120100) {
        // Any necessary database changes for Moodle 5.0.2 compatibility
        // Currently no changes needed as the database schema is compatible
    }
    
    return true;
}