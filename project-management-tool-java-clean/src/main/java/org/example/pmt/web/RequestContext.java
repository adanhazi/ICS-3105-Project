package org.example.pmt.web;

import org.example.pmt.domain.model.User;

public final class RequestContext {
    private RequestContext() {}
    private static final ThreadLocal<User> currentUser = new ThreadLocal<>();
    public static void setUser(User user) { currentUser.set(user); }
    public static User getUser() { return currentUser.get(); }
    public static void clear() { currentUser.remove(); }
}
