package com.zariscissors.receptionist.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "unanswered_logs")
public class UnansweredLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String userQuery;

    private OffsetDateTime loggedAt = OffsetDateTime.now();

    public UnansweredLog() {}
    public UnansweredLog(String userQuery) { this.userQuery = userQuery; }
    public Long getId() { return id; }
    public String getUserQuery() { return userQuery; }
    public OffsetDateTime getLoggedAt() { return loggedAt; }
}
