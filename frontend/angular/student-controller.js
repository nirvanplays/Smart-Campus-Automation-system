/* ═══════════════════════════════════════════════════
   Smart Campus — AngularJS Student Controller (Task 5 & 10)
   Full CRUD: Create, Read, Update, Delete via Node API
   ═══════════════════════════════════════════════════ */

app.controller('StudentController', ['$scope', '$http', 'API_BASE', function ($scope, $http, API_BASE) {

  $scope.students = [];
  $scope.newStudent = {};
  $scope.editingStudent = null;
  $scope.searchQuery = '';
  $scope.loading = true;
  $scope.message = '';
  $scope.messageType = '';

  // ── Load all students ──
  $scope.loadStudents = function () {
    $scope.loading = true;
    $http.get(API_BASE + '/students')
      .then(function (res) {
        $scope.students = res.data;
        $scope.loading = false;
      })
      .catch(function (err) {
        $scope.showMessage('❌ Failed to load students. Is the server running?', 'danger');
        $scope.loading = false;
      });
  };

  // ── Add new student ──
  $scope.addStudent = function () {
    if (!$scope.newStudent.name || !$scope.newStudent.rollNo || !$scope.newStudent.email || !$scope.newStudent.department || !$scope.newStudent.year) {
      $scope.showMessage('⚠️ Please fill all required fields', 'warning');
      return;
    }

    $http.post(API_BASE + '/students', $scope.newStudent)
      .then(function (res) {
        $scope.students.push(res.data);
        $scope.newStudent = {};
        $scope.showMessage('✅ Student added successfully!', 'success');
      })
      .catch(function (err) {
        $scope.showMessage('❌ ' + (err.data ? err.data.error : 'Failed to add student'), 'danger');
      });
  };

  // ── Edit student ──
  $scope.editStudent = function (student) {
    $scope.editingStudent = angular.copy(student);
  };

  $scope.cancelEdit = function () {
    $scope.editingStudent = null;
  };

  $scope.updateStudent = function () {
    $http.put(API_BASE + '/students/' + $scope.editingStudent._id, $scope.editingStudent)
      .then(function (res) {
        var index = $scope.students.findIndex(function (s) { return s._id === res.data._id; });
        if (index !== -1) $scope.students[index] = res.data;
        $scope.editingStudent = null;
        $scope.showMessage('✅ Student updated successfully!', 'success');
      })
      .catch(function (err) {
        $scope.showMessage('❌ Failed to update student', 'danger');
      });
  };

  // ── Delete student ──
  $scope.deleteStudent = function (id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    $http.delete(API_BASE + '/students/' + id)
      .then(function () {
        $scope.students = $scope.students.filter(function (s) { return s._id !== id; });
        $scope.showMessage('🗑️ Student deleted successfully', 'warning');
      })
      .catch(function (err) {
        $scope.showMessage('❌ Failed to delete student', 'danger');
      });
  };

  // ── Show message ──
  $scope.showMessage = function (msg, type) {
    $scope.message = msg;
    $scope.messageType = type;
    setTimeout(function () {
      $scope.$apply(function () {
        $scope.message = '';
      });
    }, 4000);
  };

  // ── Filter function ──
  $scope.filterStudents = function (student) {
    if (!$scope.searchQuery) return true;
    var q = $scope.searchQuery.toLowerCase();
    return (student.name && student.name.toLowerCase().includes(q)) ||
           (student.rollNo && student.rollNo.toLowerCase().includes(q)) ||
           (student.department && student.department.toLowerCase().includes(q));
  };

  // Init
  $scope.loadStudents();
}]);
