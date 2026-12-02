package com.zariscissors.receptionist.controller;

import com.zariscissors.receptionist.model.FaqItem;
import com.zariscissors.receptionist.model.LeadRecord;
import com.zariscissors.receptionist.repository.FaqRepository;
import com.zariscissors.receptionist.repository.LeadRepository;
import com.zariscissors.receptionist.repository.UnansweredLogRepository;
import com.zariscissors.receptionist.service.GuardrailRouterService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class ReceptionistController {

    @Value("${salon.owner.phone}")
    private String ownerPhone;

    private final GuardrailRouterService routerService;
    private final FaqRepository faqRepository;
    private final LeadRepository leadRepository;
    private final UnansweredLogRepository unansweredRepo;

    public ReceptionistController(
            GuardrailRouterService routerService,
            FaqRepository faqRepository,
            LeadRepository leadRepository,
            UnansweredLogRepository unansweredRepo) {
        this.routerService = routerService;
        this.faqRepository = faqRepository;
        this.leadRepository = leadRepository;
        this.unansweredRepo = unansweredRepo;
    }

    @PostMapping("/chat")
    public ResponseEntity> handleChat(@RequestBody Map<String, String> payload) {
        String message = payload.getOrDefault("message", "");
        return ResponseEntity.ok(routerService.evaluateMessage(message));
    }

    @PostMapping("/leads")
    public ResponseEntity<?> captureLead(@RequestBody LeadRecord lead) {
        if (!lead.isConsentGiven()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Explicit caller consent is required."));
        }
        LeadRecord saved = leadRepository.save(lead);
        String ownerSummary = String.format(
            "NEW LEAD — Zari & Scissors (Limbodhi, Indore) | Client: %s (%s) | Service: %s | Slot: %s | Forwarded to: %s",
            saved.getCallerName(), saved.getCallerPhone(), saved.getRequestedService(), saved.getPreferredSlot(), ownerPhone
        );
        return ResponseEntity.ok(Map.of("lead", saved, "whatsappSummary", ownerSummary));
    }

    @GetMapping("/leads")
    public List<LeadRecord> getLeads() {
        return leadRepository.findAll();
    }

    @GetMapping("/faqs")
    public List<FaqItem> getFaqs() {
        return faqRepository.findAll();
    }

    @PostMapping("/faqs")
    public FaqItem addFaq(@RequestBody FaqItem faq) {
        return faqRepository.save(faq);
    }

    @GetMapping("/unanswered")
    public ResponseEntity<?> getUnansweredLogs() {
        return ResponseEntity.ok(unansweredRepo.findAll());
    }
}
