package com.nayan.craftflow.stories;

import com.nayan.craftflow.shared.ResourceNotFoundException;
import com.nayan.craftflow.shared.WorkItemStatus;
import com.nayan.craftflow.stories.StoryDtos.CreateStoryRequest;
import com.nayan.craftflow.stories.StoryDtos.StoryResponse;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StoryService {

    private final StoryRepository storyRepository;

    public StoryService(StoryRepository storyRepository) {
        this.storyRepository = storyRepository;
    }

    public List<StoryResponse> findAll() {
        return storyRepository.findAll().stream().map(StoryResponse::from).toList();
    }

    public StoryResponse create(CreateStoryRequest request) {
        Story story = new Story(request.title().trim(), request.description(), request.storyPoints());
        return StoryResponse.from(storyRepository.save(story));
    }

    public StoryResponse updateStatus(Long id, WorkItemStatus newStatus) {
        Story story = storyRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Story not found: " + id));
        story.setStatus(newStatus);
        return StoryResponse.from(storyRepository.save(story));
    }

    public void delete(Long id) {
        if (!storyRepository.existsById(id)) {
            throw new ResourceNotFoundException("Story not found: " + id);
        }
        storyRepository.deleteById(id);
    }
}
