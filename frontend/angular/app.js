/* ═══════════════════════════════════════════════════
   Smart Campus — AngularJS App Module (Task 5)
   ═══════════════════════════════════════════════════ */

var app = angular.module('SmartCampusApp', []);

// API Base URL
var apiBase = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:'))
  ? 'http://localhost:3000/api'
  : '/api';
app.constant('API_BASE', apiBase);
