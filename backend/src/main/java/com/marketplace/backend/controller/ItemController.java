package com.marketplace.backend.controller;

import com.marketplace.backend.model.Item;
import com.marketplace.backend.model.User;
import com.marketplace.backend.repository.ItemRepository;
import com.marketplace.backend.repository.UserRepository;
import com.marketplace.backend.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/items")
public class ItemController {
    @Autowired
    ItemRepository itemRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public List<Item> getAllItems(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return itemRepository.findByCategoryContainingIgnoreCaseOrTitleContainingIgnoreCase(search, search);
        }
        return itemRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Item> getItem(@PathVariable Long id) {
        return itemRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createItem(@RequestBody Item item) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        item.setUser(user);
        item.setStatus(Item.Status.AVAILABLE);
        Item savedItem = itemRepository.save(item);
        return ResponseEntity.ok(savedItem);
    }

    @PutMapping("/{id}/sold")
    public ResponseEntity<?> markAsSold(@PathVariable Long id) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Optional<Item> itemOpt = itemRepository.findById(id);
        
        if (itemOpt.isPresent()) {
            Item item = itemOpt.get();
            if (item.getUser().getId().equals(userDetails.getId()) || 
                userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
                item.setStatus(Item.Status.SOLD);
                return ResponseEntity.ok(itemRepository.save(item));
            }
            return ResponseEntity.status(403).body("Unauthorized to modify this item");
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/me")
    public List<Item> getMyItems() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return itemRepository.findByUserId(userDetails.getId());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteItem(@PathVariable Long id) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Optional<Item> itemOpt = itemRepository.findById(id);

        if (itemOpt.isPresent()) {
            Item item = itemOpt.get();
            if (item.getUser().getId().equals(userDetails.getId()) ||
                userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
                itemRepository.deleteById(id);
                return ResponseEntity.ok().build();
            }
            return ResponseEntity.status(403).body("Unauthorized to delete this item");
        }
        return ResponseEntity.notFound().build();
    }
}
