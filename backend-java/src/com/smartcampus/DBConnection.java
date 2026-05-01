package com.smartcampus;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * DBConnection — MySQL JDBC Connection Helper
 * Used by all servlets to connect to the smartcampus MySQL database.
 */
public class DBConnection {

    private static final String URL      = "jdbc:mysql://localhost:3306/smartcampus";
    private static final String USERNAME = "root";
    private static final String PASSWORD = "";  // Default XAMPP MySQL has no password

    public static Connection getConnection() throws ClassNotFoundException, SQLException {
        Class.forName("com.mysql.cj.jdbc.Driver");
        return DriverManager.getConnection(URL, USERNAME, PASSWORD);
    }
}
