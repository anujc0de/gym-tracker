
package com.gym.config;
import com.gym.entity.Member;
import com.gym.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    private final MemberRepository repo;

    public void run(String... args) {
        if (repo.count() == 0) {
            repo.save(new Member(null, "Rahul", LocalDate.now()));
            repo.save(new Member(null, "Amit", LocalDate.now()));
            repo.save(new Member(null, "Neha", LocalDate.now()));
        }
    }
}
