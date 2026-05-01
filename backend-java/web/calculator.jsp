<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<jsp:useBean id="calcBean" class="com.smartcampus.ArithmeticBean" scope="request" />
<jsp:setProperty name="calcBean" property="*" />
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>JSP Calculator - Smart Campus</title>
    <style>
        body { font-family: 'Segoe UI', sans-serif; background: #0a0a23; color: #f0f0f0; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
        .calculator { background: #16213e; padding: 30px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); width: 100%; max-width: 400px; text-align: center; border: 1px solid rgba(255,255,255,0.1); }
        h2 { color: #00c897; margin-bottom: 20px; }
        input, select { width: 90%; padding: 10px; margin-bottom: 15px; background: #0a0a23; border: 1px solid rgba(255,255,255,0.2); color: #fff; border-radius: 6px; }
        .btn { background: linear-gradient(135deg, #e94560, #533483); color: white; border: none; padding: 12px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; width: 95%; transition: 0.3s; }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 4px 15px rgba(233,69,96,0.5); }
        .result { margin-top: 20px; padding: 15px; background: rgba(0,200,151,0.1); border: 1px solid #00c897; border-radius: 6px; font-size: 1.2rem; font-weight: bold; color: #00c897; }
    </style>
</head>
<body>
    <div class="calculator">
        <h2>🧮 JSP Bean Calculator</h2>
        <form method="post" action="calculator.jsp">
            <input type="number" name="num1" step="any" placeholder="Enter first number" value="<%= (request.getParameter("num1") != null) ? request.getParameter("num1") : "" %>" required>
            <select name="operation" required>
                <option value="add" <%= "add".equals(request.getParameter("operation")) ? "selected" : "" %>>Addition (+)</option>
                <option value="subtract" <%= "subtract".equals(request.getParameter("operation")) ? "selected" : "" %>>Subtraction (-)</option>
                <option value="multiply" <%= "multiply".equals(request.getParameter("operation")) ? "selected" : "" %>>Multiplication (×)</option>
                <option value="divide" <%= "divide".equals(request.getParameter("operation")) ? "selected" : "" %>>Division (÷)</option>
            </select>
            <input type="number" name="num2" step="any" placeholder="Enter second number" value="<%= (request.getParameter("num2") != null) ? request.getParameter("num2") : "" %>" required>
            <button type="submit" class="btn">Calculate</button>
        </form>

        <% 
            if (request.getParameter("num1") != null && request.getParameter("num2") != null) {
        %>
            <div class="result">
                Result = <%= calcBean.getResult() %>
            </div>
        <%  } %>

        <div style="margin-top: 15px;">
            <a href="register.html" style="color: #e94560;">Go to Registration</a>
        </div>
    </div>
</body>
</html>
