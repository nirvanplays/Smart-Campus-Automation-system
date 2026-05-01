package com.smartcampus;

public class ArithmeticBean {
    private double num1;
    private double num2;
    private String operation;

    public ArithmeticBean() {
        this.num1 = 0;
        this.num2 = 0;
        this.operation = "add";
    }

    public double getNum1() {
        return num1;
    }

    public void setNum1(double num1) {
        this.num1 = num1;
    }

    public double getNum2() {
        return num2;
    }

    public void setNum2(double num2) {
        this.num2 = num2;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public double getResult() {
        switch (operation) {
            case "add": return num1 + num2;
            case "subtract": return num1 - num2;
            case "multiply": return num1 * num2;
            case "divide": return num2 != 0 ? num1 / num2 : 0;
            default: return 0;
        }
    }
}
