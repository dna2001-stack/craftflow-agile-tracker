package com.nayan.craftflow.bugs;

import com.nayan.craftflow.bugs.BugDtos.BugResponse;
import com.nayan.craftflow.bugs.BugDtos.CreateBugRequest;
import com.nayan.craftflow.shared.ResourceNotFoundException;
import com.nayan.craftflow.shared.WorkItemStatus;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class BugService {

    private final BugRepository bugRepository;

    public BugService(BugRepository bugRepository) {
        this.bugRepository = bugRepository;
    }

    public List<BugResponse> findAll() {
        return bugRepository.findAll().stream().map(BugResponse::from).toList();
    }

    public BugResponse create(CreateBugRequest request) {
        Bug bug = new Bug(request.title().trim(), request.description(), request.severity());
        return BugResponse.from(bugRepository.save(bug));
    }

    public BugResponse updateStatus(Long id, WorkItemStatus newStatus) {
        Bug bug = bugRepository
                .findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found: " + id));
        bug.setStatus(newStatus);
        return BugResponse.from(bugRepository.save(bug));
    }

    public void delete(Long id) {
        if (!bugRepository.existsById(id)) {
            throw new ResourceNotFoundException("Bug not found: " + id);
        }
        bugRepository.deleteById(id);
    }
}
