package com.gym.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutLogResponseDTO {

    private Long id;
    private Long memberId;
    private String memberName;
    private LocalDate date;
    private String exerciseName;
    private int sets;
    private int reps;
    private Double weight;
    private String notes;
}
