@echo off
TITLE SCAS - Deploy Java Servlets to Tomcat
COLOR 0B

echo =======================================================
echo   ☕ Smart Campus - Deploying Java WebApp to Tomcat
echo =======================================================
echo.

set TOMCAT_HOME=C:\xampp\tomcat
set WEB_DIR=C:\SmartCampusAutomation\backend-java\web
set SRC_DIR=C:\SmartCampusAutomation\backend-java\src

echo [1/4] Creating Directory Structure...
if not exist "%WEB_DIR%\WEB-INF\classes" mkdir "%WEB_DIR%\WEB-INF\classes"
if not exist "%WEB_DIR%\WEB-INF\lib" mkdir "%WEB_DIR%\WEB-INF\lib"

echo [2/4] Verifying MySQL JDBC Driver...
if not exist "%WEB_DIR%\WEB-INF\lib\mysql-connector-j-8.1.0.jar" (
    echo Downloading MySQL Connector...
    powershell -Command "Invoke-WebRequest -Uri 'https://repo1.maven.org/maven2/com/mysql/mysql-connector-j/8.1.0/mysql-connector-j-8.1.0.jar' -OutFile '%WEB_DIR%\WEB-INF\lib\mysql-connector-j-8.1.0.jar'"
)

echo [3/4] Compiling Java Servlets...
javac -cp "%TOMCAT_HOME%\lib\servlet-api.jar;%TOMCAT_HOME%\lib\jsp-api.jar" -d "%WEB_DIR%\WEB-INF\classes" "%SRC_DIR%\com\smartcampus\*.java"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ Compilation Failed! Please check your Java syntax.
    pause
    exit /b %ERRORLEVEL%
)

echo [4/4] Copying to Tomcat webapps...
if not exist "%TOMCAT_HOME%\webapps\SmartCampusJava" mkdir "%TOMCAT_HOME%\webapps\SmartCampusJava"
xcopy "%WEB_DIR%\*" "%TOMCAT_HOME%\webapps\SmartCampusJava\" /S /E /Y /Q >nul

echo.
echo =======================================================
echo ✅ Deployment Successful!
echo Your servlets are now live at: http://localhost:8080/SmartCampusJava/register.html
echo Note: Tomcat will automatically reload the application.
echo =======================================================
pause
