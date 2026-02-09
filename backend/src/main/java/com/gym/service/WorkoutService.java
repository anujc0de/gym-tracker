
package com.gym.service;
import com.gym.dto.request.WorkoutLogRequestDTO;
import com.gym.dto.response.MemberResponseDTO;
import com.gym.dto.response.WorkoutLogResponseDTO;
import com.gym.entity.Member;
import com.gym.entity.WorkoutLog;
import com.gym.mapper.EntityMapper;
import com.gym.repository.MemberRepository;
import com.gym.repository.WorkoutLogRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {
    private final WorkoutLogRepository workoutRepo;
    private final MemberRepository memberRepo;
    private final EntityMapper mapper;

    public List<MemberResponseDTO> getMembers() {
        return mapper.toMemberResponseDTOList(memberRepo.findAll());
    }

    public List<WorkoutLogResponseDTO> getWorkouts(Long memberId) {
        validateMemberExists(memberId);
        return mapper.toWorkoutLogResponseDTOList(workoutRepo.findByMemberIdOrderByDateDesc(memberId));
    }

    public WorkoutLogResponseDTO getWorkout(Long id) {
        WorkoutLog log = workoutRepo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Workout log not found with id: " + id));
        return mapper.toWorkoutLogResponseDTO(log);
    }

    @Transactional
    public WorkoutLogResponseDTO create(WorkoutLogRequestDTO dto) {
        Long memberId = dto.getMemberId();
        if (memberId == null) {
            throw new IllegalArgumentException("Member ID is required");
        }
        Member member = memberRepo.findById(memberId)
                .orElseThrow(() -> new EntityNotFoundException("Member not found with id: " + memberId));

        WorkoutLog log = mapper.toWorkoutLogEntity(dto);
        log.setMember(member);

        WorkoutLog saved = workoutRepo.save(log);
        return mapper.toWorkoutLogResponseDTO(saved);
    }

    @Transactional
    public WorkoutLogResponseDTO update(Long id, WorkoutLogRequestDTO dto) {
        WorkoutLog log = workoutRepo.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Workout log not found with id: " + id));

        mapper.updateWorkoutLogFromDTO(dto, log);
        WorkoutLog updated = workoutRepo.save(log);
        return mapper.toWorkoutLogResponseDTO(updated);
    }

    @Transactional
    public void delete(Long id) {
        if (!workoutRepo.existsById(id)) {
            throw new EntityNotFoundException("Workout log not found with id: " + id);
        }
        workoutRepo.deleteById(id);
    }

    public List<WorkoutLogResponseDTO> recent() {
        return mapper.toWorkoutLogResponseDTOList(workoutRepo.findTop10ByOrderByDateDesc());
    }

    private void validateMemberExists(Long memberId) {
        if (memberId == null) {
            throw new IllegalArgumentException("Member ID is required");
        }
        if (!memberRepo.existsById(memberId)) {
            throw new EntityNotFoundException("Member not found with id: " + memberId);
        }
    }
}
