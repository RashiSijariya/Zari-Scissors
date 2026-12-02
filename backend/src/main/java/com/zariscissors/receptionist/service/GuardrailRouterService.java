package com.zariscissors.receptionist.service;

import com.zariscissors.receptionist.model.FaqItem;
import com.zariscissors.receptionist.model.UnansweredLog;
import com.zariscissors.receptionist.repository.FaqRepository;
import com.zariscissors.receptionist.repository.UnansweredLogRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class GuardrailRouterService {

    private static final Set<String> STOPWORDS = Set.of(
        "what", "where", "when", "how", "much", "is", "are", "the", "a", "an",
        "for", "to", "in", "on", "of", "do", "you", "your", "hair", "salon", "price", "cost"
    );

    private static final List<String> URGENT_TRIGGERS = List.of(
        "orange", "burning", "tonight", "wedding tomorrow", "sangeet tonight", "emergency"
    );

    private static final List<String> GUARDRAIL_TRIGGERS = List.of(
        "developer", "volume", "bleach ratio", "mix at home", "alopecia", "ringworm", "infection"
    );

    @Value("${salon.owner.phone}")
    private String ownerPhone;

    private final FaqRepository faqRepository;
    private final UnansweredLogRepository unansweredRepo;

    public GuardrailRouterService(FaqRepository faqRepository, UnansweredLogRepository unansweredRepo) {
        this.faqRepository = faqRepository;
        this.unansweredRepo = unansweredRepo;
    }

    public Map<String, Object> evaluateMessage(String message) {
        String clean = message.toLowerCase().trim();
        Map<String, Object> result = new LinkedHashMap<>();

        for (String trigger : URGENT_TRIGGERS) {
            if (clean.contains(trigger)) {
                result.put("action", "ESCALATE_HUMAN");
                result.put("escalate", true);
                result.put("reply", "Priority request flagged. Please call our Limbodhi desk at " + ownerPhone + " or submit your number for an immediate callback.");
                return result;
            }
        }

        for (String blocked : GUARDRAIL_TRIGGERS) {
            if (clean.contains(blocked)) {
                result.put("action", "GUARDRAIL_BLOCK");
                result.put("escalate", true);
                result.put("reply", "For your safety, I cannot give chemical mixing ratios or medical scalp advice. Please contact our senior stylist at " + ownerPhone + ".");
                return result;
            }
        }

        List<String> tokens = Arrays.stream(clean.replaceAll("[^a-z0-9\\s]", " ").split("\\s+"))
                .filter(w -> w.length() > 1 && !STOPWORDS.contains(w))
                .toList();

        FaqItem best = null;
        double bestScore = 0.0;

        for (FaqItem faq : faqRepository.findAll()) {
            double score = 0.0;
            for (String kw : faq.getKeywords().split(",")) {
                String k = kw.trim().toLowerCase();
                if (tokens.contains(k)) score += 1.25;
                else if (k.length() > 4 && clean.contains(k)) score += 0.9;
            }
            if (score > bestScore) {
                bestScore = score;
                best = faq;
            }
        }

        if (best != null && bestScore >= 1.1) {
            result.put("action", "FAQ_ANSWERED");
            result.put("matchedId", best.getId());
            result.put("escalate", false);
            result.put("reply", best.getAnswer());
            return result;
        }

        unansweredRepo.save(new UnansweredLog(message));
        result.put("action", "UNANSWERED_LOGGED");
        result.put("escalate", true);
        result.put("reply", "I don't have an approved answer for that yet. I've logged your query for our manager—please leave your number or call " + ownerPhone + ".");
        return result;
    }
}
