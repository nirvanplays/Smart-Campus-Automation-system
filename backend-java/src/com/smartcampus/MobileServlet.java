package com.smartcampus;

import java.io.*;
import java.sql.*;
import javax.servlet.*;
import javax.servlet.http.*;

/**
 * MobileServlet — Task 6
 * Handles mobile device registration form submissions
 * and stores data in MySQL database.
 */
public class MobileServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");
        PrintWriter out = response.getWriter();

        // Get form parameters
        String brand    = request.getParameter("brand");
        String model    = request.getParameter("model");
        String price    = request.getParameter("price");
        String ram      = request.getParameter("ram");
        String storage  = request.getParameter("storage");
        String ownerName = request.getParameter("ownerName");
        String regNo    = request.getParameter("regNo");

        Connection conn = null;
        PreparedStatement pstmt = null;

        try {
            conn = DBConnection.getConnection();

            String sql = "INSERT INTO mobiles (brand, model, price, ram, storage, owner_name, reg_no) VALUES (?, ?, ?, ?, ?, ?, ?)";
            pstmt = conn.prepareStatement(sql);
            pstmt.setString(1, brand);
            pstmt.setString(2, model);
            pstmt.setDouble(3, Double.parseDouble(price));
            pstmt.setString(4, ram);
            pstmt.setString(5, storage);
            pstmt.setString(6, ownerName);
            pstmt.setString(7, regNo);
            pstmt.executeUpdate();

            // Redirect to display page
            response.sendRedirect("display.jsp?success=true&brand=" + brand + "&model=" + model);

        } catch (Exception e) {
            out.println("<html><body style='background:#0a0a23;color:#e94560;font-family:sans-serif;padding:40px'>");
            out.println("<h2>❌ Error</h2>");
            out.println("<p>" + e.getMessage() + "</p>");
            out.println("<a href='register.html' style='color:#00c897'>← Back to form</a>");
            out.println("</body></html>");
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
        out.println("<h2>📱 Registered Mobiles</h2>");

        Connection conn = null;
        Statement stmt = null;
        ResultSet rs = null;

        try {
            conn = DBConnection.getConnection();
            stmt = conn.createStatement();
            rs = stmt.executeQuery("SELECT * FROM mobiles ORDER BY id DESC");

            out.println("<table border='1' cellpadding='10' style='border-collapse:collapse;border-color:#0f3460;margin-top:20px'>");
            out.println("<tr style='background:#0f3460'><th>ID</th><th>Brand</th><th>Model</th><th>Price</th><th>RAM</th><th>Storage</th><th>Owner</th><th>Reg No</th></tr>");

            while (rs.next()) {
                out.println("<tr>");
                out.println("<td>" + rs.getInt("id") + "</td>");
                out.println("<td>" + rs.getString("brand") + "</td>");
                out.println("<td>" + rs.getString("model") + "</td>");
                out.println("<td>₹" + rs.getDouble("price") + "</td>");
                out.println("<td>" + rs.getString("ram") + "</td>");
                out.println("<td>" + rs.getString("storage") + "</td>");
                out.println("<td>" + rs.getString("owner_name") + "</td>");
                out.println("<td>" + rs.getString("reg_no") + "</td>");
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

        out.println("<br><a href='register.html' style='color:#00c897'>← Register New Mobile</a>");
        out.println("</body></html>");
    }
}
