package com.nayan.craftflow.bugs;

import com.nayan.craftflow.bugs.BugDtos.BugResponse;
import com.nayan.craftflow.bugs.BugDtos.CreateBugRequest;
import com.nayan.craftflow.bugs.BugDtos.UpdateBugStatusRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/bugs")
@CrossOrigin(origins = "*")
public class BugController {

    private final BugService bugService;

    public BugController(BugService bugService) {
        this.bugService = bugService;
    }

    @GetMapping
    public List<BugResponse> listBugs() {
        return bugService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BugResponse createBug(@Valid @RequestBody CreateBugRequest request) {
        return bugService.create(request);
    }

    @PatchMapping("/{id}/status")
    public BugResponse updateBugStatus(
            @PathVariable Long id, @Valid @RequestBody UpdateBugStatusRequest request) {
        return bugService.updateStatus(id, request.status());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBug(@PathVariable Long id) {
        bugService.delete(id);
    }
}
