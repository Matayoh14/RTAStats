package matthewholmes.e7rtastatsapp.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import matthewholmes.e7rtastatsapp.backend.dto.MatchRequest;
import matthewholmes.e7rtastatsapp.backend.dto.MatchResponse;
import matthewholmes.e7rtastatsapp.backend.security.AuthUser;
import matthewholmes.e7rtastatsapp.backend.service.MatchService;

/**
 * The logged-in user's own matches. The owner always comes from the verified token (AuthUser),
 * never from the URL or request body, so a user can't reach anyone else's matches by changing an ID.
 */
@RestController
@RequestMapping("/api/me/matches")
@RequiredArgsConstructor
public class MyMatchController {

	private final MatchService matchService;

	@GetMapping
	public ResponseEntity<List<MatchResponse>> getMyMatches(@AuthenticationPrincipal AuthUser user) {
		return ResponseEntity.ok(matchService.getMatchesForOwner(user.id()));
	}

	@PutMapping("/{id}")
	public ResponseEntity<MatchResponse> updateMyMatch(@Valid @RequestBody MatchRequest request,
			@PathVariable String id, @AuthenticationPrincipal AuthUser user) {
		return ResponseEntity.ok(matchService.updateOwnMatch(request, id, user.id()));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteMyMatch(@PathVariable String id, @AuthenticationPrincipal AuthUser user) {
		matchService.deleteOwnMatch(id, user.id());
		return ResponseEntity.noContent().build();
	}
}
