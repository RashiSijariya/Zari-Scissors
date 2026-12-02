package com.zariscissors.receptionist.repository;

import com.zariscissors.receptionist.model.FaqItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FaqRepository extends JpaRepository<FaqItem, String> {
}
