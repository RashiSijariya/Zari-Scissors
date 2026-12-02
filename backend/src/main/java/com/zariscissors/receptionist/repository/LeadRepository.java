package com.zariscissors.receptionist.repository;

import com.zariscissors.receptionist.model.LeadRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository extends JpaRepository<LeadRecord, Long> {
}
