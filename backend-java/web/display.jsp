<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Success - Smart Campus Java</title>
    <style>
        body { font-family: 'Segoe UI', sans-serif; background: #0a0a23; color: #f0f0f0; min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; }
        .card { background: #16213e; border: 1px solid #00c897; border-radius: 12px; padding: 40px; }
        h1 { color: #00c897; margin-bottom: 16px; }
        a { color: #e94560; text-decoration: none; display: inline-block; margin: 10px; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="card">
        <h1>✅ Registration Successful!</h1>
        <p>The record has been saved to the MySQL database.</p>
        <br>
        <% 
            String type = request.getParameter("type");
            if ("student".equals(type)) {
        %>
            <a href="student">View All Students (GET)</a>
        <% } else { %>
            <a href="mobile">View All Mobiles (GET)</a>
        <% } %>
        <br>
        <a href="register.html">← Back to Registration</a>
    </div>
</body>
</html>
