
package com.gym.controller;
import com.gym.dto.request.WorkoutLogRequestDTO;
import com.gym.dto.response.MemberResponseDTO;
import com.gym.dto.response.WorkoutLogResponseDTO;
import com.gym.service.WorkoutService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin
@Validated
public class WorkoutController {
    private final WorkoutService service;

    @GetMapping("/members")
    public List<MemberResponseDTO> members() {
        return service.getMembers();
    }

    @GetMapping("/workouts")
    public List<WorkoutLogResponseDTO> workouts(@RequestParam @NotNull(message = "Member ID is required") Long memberId) {
        return service.getWorkouts(memberId);
    }

    @GetMapping("/workouts/{id}")
    public WorkoutLogResponseDTO workout(@PathVariable Long id) {
        return service.getWorkout(id);
    }

    @PostMapping("/workouts")
    public ResponseEntity<WorkoutLogResponseDTO> create(@RequestBody @Valid WorkoutLogRequestDTO dto) {
        WorkoutLogResponseDTO created = service.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/workouts/{id}")
    public WorkoutLogResponseDTO update(@PathVariable Long id, @RequestBody @Valid WorkoutLogRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/workouts/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/workouts/recent")
    public List<WorkoutLogResponseDTO> recent() {
        return service.recent();
    }
}
