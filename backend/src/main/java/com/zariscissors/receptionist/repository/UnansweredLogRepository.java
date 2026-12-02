package com.zariscissors.receptionist.repository;

import com.zariscissors.receptionist.model.UnansweredLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UnansweredLogRepository extends JpaRepository<UnansweredLog, Long> {
}
