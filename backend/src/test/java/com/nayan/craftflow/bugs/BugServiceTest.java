package com.nayan.craftflow.bugs;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.nayan.craftflow.bugs.BugDtos.BugResponse;
import com.nayan.craftflow.bugs.BugDtos.CreateBugRequest;
import com.nayan.craftflow.shared.ResourceNotFoundException;
import com.nayan.craftflow.shared.WorkItemStatus;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class BugServiceTest {

    @Mock
    private BugRepository bugRepository;

    @InjectMocks
    private BugService bugService;

    @Test
    void createTrimsTitleAndSavesBug() {
        when(bugRepository.save(any(Bug.class))).thenAnswer(invocation -> invocation.getArgument(0));

        BugResponse response = bugService.create(new CreateBugRequest("  Fix 500 error  ", "Null check", BugSeverity.HIGH));

        assertEquals("Fix 500 error", response.title());
        assertEquals(BugSeverity.HIGH, response.severity());
        assertEquals(WorkItemStatus.TODO, response.status());
        verify(bugRepository).save(any(Bug.class));
    }

    @Test
    void updateStatusThrowsWhenBugNotFound() {
        when(bugRepository.findById(42L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> bugService.updateStatus(42L, WorkItemStatus.IN_PROGRESS));
    }

    @Test
    void deleteRemovesExistingBug() {
        when(bugRepository.existsById(7L)).thenReturn(true);

        bugService.delete(7L);

        verify(bugRepository).deleteById(7L);
    }
}
