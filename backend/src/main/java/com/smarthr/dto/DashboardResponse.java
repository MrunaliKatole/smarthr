
package com.smarthr.dto;

public class DashboardResponse {

    private long totalEmployees;
    private long totalDepartments;
    private long presentToday;
    private long pendingLeaves;
    private long totalPayrolls;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalEmployees,
            long totalDepartments,
            long presentToday,
            long pendingLeaves,
            long totalPayrolls) {

        this.totalEmployees = totalEmployees;
        this.totalDepartments = totalDepartments;
        this.presentToday = presentToday;
        this.pendingLeaves = pendingLeaves;
        this.totalPayrolls = totalPayrolls;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public long getPresentToday() {
        return presentToday;
    }

    public void setPresentToday(long presentToday) {
        this.presentToday = presentToday;
    }

    public long getPendingLeaves() {
        return pendingLeaves;
    }

    public void setPendingLeaves(long pendingLeaves) {
        this.pendingLeaves = pendingLeaves;
    }

    public long getTotalPayrolls() {
        return totalPayrolls;
    }

    public void setTotalPayrolls(long totalPayrolls) {
        this.totalPayrolls = totalPayrolls;
    }
}
