package org.example.pmt.web.dto;

import java.util.List;

public final class DtoModels {
    private DtoModels() {}
    public static final class CreateProjectReq { public String name; public String description; }
    public static final class CreateTaskReq { public String title; public String description; public String priority; public String deadline; }
    public static final class AssignTaskReq { public String assigneeId; public String strategy; public List<String> candidateUserIds; }
    public static final class ChangeStatusReq { public String to; }
    public static final class AddCommentReq { public String text; }
    public static final class AddAttachmentReq { public String fileName; public String url; }
}
