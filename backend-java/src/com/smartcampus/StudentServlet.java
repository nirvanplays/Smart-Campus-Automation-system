package com.smartcampus;

import java.io.*;
import java.sql.*;
import javax.servlet.*;
import javax.servlet.http.*;

/**
 * StudentServlet — Student CRUD via Java Servlet
 * Stores/retrieves student data from MySQL.
 */
public class StudentServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String name   = request.getParameter("name");
        String rollNo = request.getParameter("rollNo");
        String dept   = request.getParameter("department");
        String year   = request.getParameter("year");
        String email  = request.getParameter("email");
        String phone  = request.getParameter("phone");

        Connection conn = null;
        PreparedStatement pstmt = null;

        try {
            conn = DBConnection.getConnection();
            String sql = "INSERT INTO students (name, roll_no, department, year, email, phone) VALUES (?, ?, ?, ?, ?, ?)";
            pstmt = conn.prepareStatement(sql);
            pstmt.setString(1, name);
            pstmt.setString(2, rollNo);
            pstmt.setString(3, dept);
            pstmt.setInt(4, Integer.parseInt(year));
            pstmt.setString(5, email);
            pstmt.setString(6, phone);
            pstmt.executeUpdate();

            response.sendRedirect("display.jsp?type=student&success=true");
        } catch (Exception e) {
            response.setContentType("text/html");
            PrintWriter out = response.getWriter();
            out.println("<html><body style='background:#0a0a23;color:#e94560;font-family:sans-serif;padding:40px'>");
            out.println("<h2>❌ Error: " + e.getMessage() + "</h2>");
            out.println("<a href='register.html' style='color:#00c897'>← Back</a></body></html>");
        } finally {
            try { if (pstmt != null) pstmt.close(); } catch (Exception e) {}
            try { if (conn != null) conn.close(); } catch (Exception e) {}
        }
    }

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");
        PrintWriter out = response.getWriter();

        out.println("<html><body style='background:#0a0a23;color:#f0f0f0;font-family:sans-serif;padding:40px'>");
        out.println("<h2>📚 Registered Students</h2>");

        Connection conn = null;
        Statement stmt = null;
        ResultSet rs = null;

        try {
            conn = DBConnection.getConnection();
            stmt = conn.createStatement();
            rs = stmt.executeQuery("SELECT * FROM students ORDER BY id DESC");

            out.println("<table border='1' cellpadding='10' style='border-collapse:collapse;border-color:#0f3460;margin-top:20px'>");
            out.println("<tr style='background:#0f3460'><th>ID</th><th>Name</th><th>Roll No</th><th>Dept</th><th>Year</th><th>Email</th><th>Phone</th></tr>");

            while (rs.next()) {
                out.println("<tr>");
                out.println("<td>" + rs.getInt("id") + "</td>");
                out.println("<td>" + rs.getString("name") + "</td>");
                out.println("<td>" + rs.getString("roll_no") + "</td>");
                out.println("<td>" + rs.getString("department") + "</td>");
                out.println("<td>" + rs.getInt("year") + "</td>");
                out.println("<td>" + rs.getString("email") + "</td>");
                out.println("<td>" + rs.getString("phone") + "</td>");
                out.println("</tr>");
            }
            out.println("</table>");
        } catch (Exception e) {
            out.println("<p style='color:#e94560'>Error: " + e.getMessage() + "</p>");
        } finally {
            try { if (rs != null) rs.close(); } catch (Exception e) {}
            try { if (stmt != null) stmt.close(); } catch (Exception e) {}
            try { if (conn != null) conn.close(); } catch (Exception e) {}
        }

        out.println("<br><a href='register.html' style='color:#00c897'>← Register New</a>");
        out.println("</body></html>");
    }
}
