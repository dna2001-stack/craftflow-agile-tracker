package com.nayan.craftflow.stories;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.nayan.craftflow.shared.ResourceNotFoundException;
import com.nayan.craftflow.shared.WorkItemStatus;
import com.nayan.craftflow.stories.StoryDtos.CreateStoryRequest;
import com.nayan.craftflow.stories.StoryDtos.StoryResponse;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class StoryServiceTest {

    @Mock
    private StoryRepository storyRepository;

    @InjectMocks
    private StoryService storyService;

    @Test
    void createTrimsTitleAndDefaultsStatusToTodo() {
        when(storyRepository.save(any(Story.class))).thenAnswer(invocation -> invocation.getArgument(0));

        StoryResponse response = storyService.create(new CreateStoryRequest("  Build API  ", "REST endpoints", 5));

        assertEquals("Build API", response.title());
        assertEquals(WorkItemStatus.TODO, response.status());
        assertEquals(5, response.storyPoints());
        verify(storyRepository).save(any(Story.class));
    }

    @Test
    void updateStatusThrowsWhenStoryNotFound() {
        when(storyRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> storyService.updateStatus(99L, WorkItemStatus.DONE));
    }

    @Test
    void deleteThrowsWhenStoryDoesNotExist() {
        when(storyRepository.existsById(99L)).thenReturn(false);

        assertThrows(ResourceNotFoundException.class, () -> storyService.delete(99L));
        verify(storyRepository, never()).deleteById(99L);
    }
}
