package com.gym.mapper;

import com.gym.dto.request.MemberRequestDTO;
import com.gym.dto.request.WorkoutLogRequestDTO;
import com.gym.dto.response.MemberResponseDTO;
import com.gym.dto.response.WorkoutLogResponseDTO;
import com.gym.entity.Member;
import com.gym.entity.WorkoutLog;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(
    componentModel = "spring",
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface EntityMapper {

    // Member mappings
    MemberResponseDTO toMemberResponseDTO(Member member);

    @Mapping(target = "id", ignore = true)
    Member toMemberEntity(MemberRequestDTO dto);

    List<MemberResponseDTO> toMemberResponseDTOList(List<Member> members);

    // WorkoutLog mappings
    @Mapping(source = "member.id", target = "memberId")
    @Mapping(source = "member.name", target = "memberName")
    WorkoutLogResponseDTO toWorkoutLogResponseDTO(WorkoutLog log);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "member", ignore = true)
    WorkoutLog toWorkoutLogEntity(WorkoutLogRequestDTO dto);

    List<WorkoutLogResponseDTO> toWorkoutLogResponseDTOList(List<WorkoutLog> logs);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "member", ignore = true)
    void updateWorkoutLogFromDTO(WorkoutLogRequestDTO dto, @MappingTarget WorkoutLog log);
}
