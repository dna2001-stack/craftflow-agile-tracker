package com.nayan.craftflow.bugs;

import com.nayan.craftflow.shared.WorkItemStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public final class BugDtos {

    private BugDtos() {}

    public record CreateBugRequest(
            @NotBlank(message = "Title is required") String title,
            String description,
            @NotNull(message = "Severity is required") BugSeverity severity) {}

    public record UpdateBugStatusRequest(@NotNull(message = "Status is required") WorkItemStatus status) {}

    public record BugResponse(
            Long id, String title, String description, BugSeverity severity, WorkItemStatus status, Instant createdAt) {

        public static BugResponse from(Bug bug) {
            return new BugResponse(
                    bug.getId(),
                    bug.getTitle(),
                    bug.getDescription(),
                    bug.getSeverity(),
                    bug.getStatus(),
                    bug.getCreatedAt());
        }
    }
}
