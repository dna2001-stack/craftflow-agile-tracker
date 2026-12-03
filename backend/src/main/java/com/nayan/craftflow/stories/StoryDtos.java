package com.nayan.craftflow.stories;

import com.nayan.craftflow.shared.WorkItemStatus;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public final class StoryDtos {

    private StoryDtos() {}

    public record CreateStoryRequest(
            @NotBlank(message = "Title is required") String title,
            String description,
            @Min(value = 1, message = "Story points must be at least 1")
                    @Max(value = 21, message = "Story points must be at most 21")
                    int storyPoints) {}

    public record UpdateStoryStatusRequest(@NotNull(message = "Status is required") WorkItemStatus status) {}

    public record StoryResponse(
            Long id, String title, String description, int storyPoints, WorkItemStatus status, Instant createdAt) {

        public static StoryResponse from(Story story) {
            return new StoryResponse(
                    story.getId(),
                    story.getTitle(),
                    story.getDescription(),
                    story.getStoryPoints(),
                    story.getStatus(),
                    story.getCreatedAt());
        }
    }
}
